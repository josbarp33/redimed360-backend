import { Controller, Post, Body, Get, Req, UseGuards, Query, Res } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiQuery } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ResendVerificationDto } from './dto/resend-verification.dto';
import { RequestPasswordResetDto } from './dto/request-password-reset.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { JwtService } from '@nestjs/jwt';
import { Public } from 'src/common/decorators/public/public.decorator';
import { GoogleAuthGuard } from 'src/common/guards/google/google.guards';
import { RegisterResponseDto } from './dto/register-response.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { RefreshTokensResponseDto } from './dto/refresh-tokens-response.dto';
import { MessageResponseDto, ValidTokenResponseDto } from 'src/common/dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService
  ) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Registro de nuevo usuario' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 201,
    description: 'Usuario registrado. Revisar email para verificación.',
    type: RegisterResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos o email ya registrado' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Inicio de sesión' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Tokens de acceso y refresh más datos del usuario.',
    type: LoginResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Credenciales inválidas, email no verificado o usuario baneado' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Public()
  @Post('refresh')
  @ApiOperation({ summary: 'Refrescar tokens' })
  @ApiBody({ schema: { type: 'object', properties: { refreshToken: { type: 'string' } }, required: ['refreshToken'] } })
  @ApiResponse({
    status: 200,
    description: 'Nuevos accessToken y refreshToken. Reemplazar los almacenados en frontend.',
    type: RefreshTokensResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Refresh token inválido o expirado' })
  refresh(@Body('refreshToken') refreshToken: string) {
    return this.authService.refreshTokens(refreshToken);
  }

  @Public()
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({ summary: 'Iniciar login con Google OAuth' })
  @ApiResponse({ status: 302, description: 'Redirección a Google para autenticación' })
  googleAuth() {}

  @Public()
  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({ summary: 'Callback OAuth Google (redirige al frontend con tokens)' })
  @ApiResponse({
    status: 302,
    description: 'Redirección al frontend con accessToken y refreshToken en query (oauth-success). Misma forma que LoginResponseDto.',
  })
  async googleCallback(@Req() req, @Res() res) {
    const tokens = await this.authService.googleLogin(req.user);

    // 🔁 Redirigir al frontend con tokens
    res.redirect(
      `${process.env.FRONTEND_URL}/oauth-success?accessToken=${tokens.accessToken}&refreshToken=${tokens.refreshToken}`,
    );
  }

  @Public()
  @Get('verify-email')
  @ApiOperation({ summary: 'Verificar email con token' })
  @ApiQuery({ name: 'token', required: true, description: 'Token de verificación enviado por email' })
  @ApiResponse({
    status: 200,
    description: 'Email verificado. Retorna { message }.',
    type: MessageResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Token inválido o expirado' })
  verifyEmail(@Query('token') token: string) {
    return this.authService.verifyEmail(token);
  }

  @Public()
  @Post('resend-verification')
  @ApiOperation({ summary: 'Reenviar email de verificación' })
  @ApiBody({ type: ResendVerificationDto })
  @ApiResponse({
    status: 200,
    description: 'Mensaje genérico (anti-enumeración). Siempre { message }.',
    type: MessageResponseDto,
  })
  resendVerification(@Body() dto: ResendVerificationDto) {
    return this.authService.resendVerificationEmail(dto.email);
  }

  @Public()
  @Post('password-reset/request')
  @ApiOperation({ summary: 'Solicitar recuperación de contraseña' })
  @ApiBody({ type: RequestPasswordResetDto })
  @ApiResponse({
    status: 200,
    description: 'Mensaje genérico. Si el email existe, se envió el enlace.',
    type: MessageResponseDto,
  })
  requestPasswordReset(@Body() dto: RequestPasswordResetDto) {
    return this.authService.requestPasswordReset(dto.email);
  }

  @Public()
  @Post('password-reset/confirm')
  @ApiOperation({ summary: 'Confirmar nueva contraseña con token' })
  @ApiBody({ type: ResetPasswordDto })
  @ApiResponse({
    status: 200,
    description: 'Contraseña actualizada correctamente.',
    type: MessageResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Token inválido o expirado' })
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto.token, dto.password);
  }

  @Public()
  @Get('password-reset/validate')
  @ApiOperation({ summary: 'Validar token de recuperación de contraseña' })
  @ApiQuery({ name: 'token', required: true, description: 'Token de recuperación' })
  @ApiResponse({
    status: 200,
    description: 'Token válido. Retorna { valid: true }. Usar antes de mostrar formulario de nueva contraseña.',
    type: ValidTokenResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Token inválido o expirado' })
  validateResetToken(@Query('token') token: string) {
    this.jwtService.verify(token, {
      secret: process.env.PASSWORD_RESET_SECRET,
    });
    return { valid: true };
  }
}
