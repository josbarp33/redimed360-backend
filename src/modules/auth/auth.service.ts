import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '../../common/enums/role.enum';
import { EmailService } from '../notifications/mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService
  ) {}

  //////////////////////////////////////////////////////
  // HELPERS
  //////////////////////////////////////////////////////
  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  private async comparePasswords(
    password: string,
    hash: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  private generateTokens(user: User) {
    const payload = { 
      sub: user.id,
      email: user.email, 
      role: user.role 
    };

    const accessToken = this.jwtService.sign(payload);

    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN ?? '7d') as any,
    });

    return { accessToken, refreshToken };
  }

  //////////////////////////////////////////////////////
  // REGISTER
  //////////////////////////////////////////////////////
  async register(dto: RegisterDto) {
    const exists = await this.userRepo.findOne({
      where: { email: dto.email },
    });

    if (exists) {
      throw new BadRequestException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.userRepo.create({
      email: dto.email,
      password: hashedPassword,
      role: dto.role,
      isEmailVerified: false,
    });

    await this.userRepo.save(user);

    const token = this.generateEmailVerificationToken(user);

    const verificationLink = `${process.env.FRONTEND_VERIFY_EMAIL_URL}?token=${token}`;

    await this.emailService.sendVerificationEmail(
      user.email,
      verificationLink,
    );

    return {
      message: 'Registration successful. Please verify your email.',
      isEmailVerified: user.isEmailVerified
    };
  }


  //////////////////////////////////////////////////////
  // LOGIN
  //////////////////////////////////////////////////////
  async login(dto: LoginDto | User) {

    
    if (dto instanceof User) {
      const tokens = this.generateTokens(dto);
      return {
        ...tokens,
        user: {
          email: dto.email,
          role: dto.role
        }
      };
    }
    
    const user = await this.userRepo.findOne({
      where: { email: dto.email },
    });
    
    if (!user || !user.password) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    if (!user.isEmailVerified) {
      throw new UnauthorizedException('Please verify your email');
    }
    
    if (user.isBanned) {
      throw new UnauthorizedException('User is banned');
    }
    
    const passwordValid = await this.comparePasswords(
      dto.password,
      user.password,
    );
    
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = this.generateTokens(user);

    await this.userRepo.update(user.id, {
      refreshTokenHash: await bcrypt.hash(tokens.refreshToken, 10),
      refreshTokenExpiresAt: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000,
      ),
    });

    return {
      ...tokens,
      user: {
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
      }
    };
  }

  //////////////////////////////////////////////////////
  // REFRESH TOKEN
  //////////////////////////////////////////////////////
  async refreshTokens(refreshToken: string) {
  try {
    const payload = this.jwtService.verify(refreshToken, {
      secret: process.env.JWT_REFRESH_SECRET,
    });

    const user = await this.userRepo.findOne({
      where: { id: payload.sub },
    });

    if (
      !user ||
      !user.refreshTokenHash ||
      !user.refreshTokenExpiresAt
    ) {
      throw new UnauthorizedException();
    }

    if (user.refreshTokenExpiresAt < new Date()) {
      throw new UnauthorizedException();
    }

    const isValid = await bcrypt.compare(
      refreshToken,
      user.refreshTokenHash,
    );

    if (!isValid) {
      throw new UnauthorizedException();
    }

    // 🔄 ROTACIÓN
    const tokens = this.generateTokens(user);

    user.refreshTokenHash = await bcrypt.hash(tokens.refreshToken, 10);
    user.refreshTokenExpiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    );

    await this.userRepo.save(user);

    return tokens;
  } catch {
    throw new UnauthorizedException('Invalid refresh token');
  }
}


  //////////////////////////////////////////////////////
  // GOOGLE LOGIN
  //////////////////////////////////////////////////////
  async googleLogin(googleUser: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
  }) {
    let user = await this.userRepo.findOne({
      where: [
        { googleId: googleUser.googleId },
        { email: googleUser.email },
      ],
    });

    // 🆕 Registro automático
    if (!user) {
      user = this.userRepo.create({
        email: googleUser.email,
        googleId: googleUser.googleId,
        role: Role.PATIENT,
        isEmailVerified: true, // Google ya verifica
      });

      await this.userRepo.save(user);
    }

    // 🔗 Vincular cuenta local existente
    if (!user.googleId) {
      user.googleId = googleUser.googleId;
      user.isEmailVerified = true;
      await this.userRepo.save(user);
    }

    return this.login(user);
  }


  //////////////////////////////////////////////////////
  // TOKEN GENERATION FOR EMAIL VERIFICATION
  //////////////////////////////////////////////////////
  private generateEmailVerificationToken(user: User): string {
    return this.jwtService.sign(
      {
        sub: user.id,
        email: user.email,
      },
      {
        secret: process.env.EMAIL_VERIFICATION_SECRET,
        expiresIn: (process.env.EMAIL_VERIFICATION_EXPIRES_IN ?? '15m') as any,
      },
    );
  }

  async verifyEmail(token: string) {
    try {
      const payload = this.jwtService.verify(token, {
        secret: process.env.EMAIL_VERIFICATION_SECRET,
      });

      const user = await this.userRepo.findOne({
        where: { id: payload.sub },
      });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      if (user.isEmailVerified) {
        return { message: 'Email already verified' };
      }

      user.isEmailVerified = true;
      await this.userRepo.save(user);

      return { message: 'Email verified successfully 🎉' };
    } catch {
      throw new BadRequestException('Invalid or expired token');
    }
  }

  async resendVerificationEmail(email: string) {
    const user = await this.userRepo.findOne({
      where: { email },
    });

    // 🔐 Seguridad: respuesta genérica
    if (!user) {
      return {
        message: 'If the email exists, a verification link has been sent.',
      };
    }

    if (user.isEmailVerified) {
      return {
        message: 'Email is already verified.',
      };
    }

    const token = this.generateEmailVerificationToken(user);

    const verificationLink = `${process.env.FRONTEND_VERIFY_EMAIL_URL}?token=${token}`;

    await this.emailService.sendVerificationEmail(
      user.email,
      verificationLink,
    );

    return {
      message: 'If the email exists, a verification link has been sent.',
    };
  }

  private generatePasswordResetToken(user: User): string {
    return this.jwtService.sign(
      { sub: user.id, email: user.email },
      {
        secret: process.env.PASSWORD_RESET_SECRET,
        expiresIn: (process.env.PASSWORD_RESET_EXPIRES_IN ?? '15m') as any,
      },
    );
  }

  async requestPasswordReset(email: string) {
    const user = await this.userRepo.findOne({ where: { email } });

    // 🔐 Respuesta genérica (anti-enumeración)
    if (!user) {
      return {
        message: 'If the email exists, a reset link has been sent.',
      };
    }

    const token = this.generatePasswordResetToken(user);
    const resetLink = `${process.env.FRONTEND_RESET_PASSWORD_URL}?token=${token}`;

    await this.emailService.sendPasswordResetEmail(user.email, resetLink);

    return {
      message: 'If the email exists, a reset link has been sent.',
    };
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const payload = this.jwtService.verify(token, {
        secret: process.env.PASSWORD_RESET_SECRET,
      });

      const user = await this.userRepo.findOne({
        where: { id: payload.sub },
      });

      if (!user) {
        throw new BadRequestException('Invalid token');
      }

      user.password = await bcrypt.hash(newPassword, 10);
      user.passwordChangedAt = new Date(); // 🔥 CLAVE
      await this.userRepo.save(user);

      return { message: 'Password updated successfully' };
    } catch {
      throw new BadRequestException('Invalid or expired token');
    }
  }

  async logout(userId: string) {
    await this.userRepo.update(userId, {
      refreshTokenHash: undefined,
      refreshTokenExpiresAt: undefined,
    });
  }






}
