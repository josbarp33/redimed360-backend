import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { mailTransporter } from 'src/config/mail.config';

@Injectable()
export class EmailService {
  async sendVerificationEmail(email: string, verificationLink: string) {
    try {
      await mailTransporter.sendMail({
        from: process.env.MAIL_FROM,
        to: email,
        subject: 'Verify your email | Redimed360',
        html: `
          <div style="font-family: Arial, sans-serif;">
            <h2>Welcome to Redimed360 👋</h2>
            <p>Please verify your email by clicking the button below:</p>
            <a href="${verificationLink}"
               style="
                 display:inline-block;
                 padding:12px 20px;
                 background:#2563eb;
                 color:#fff;
                 text-decoration:none;
                 border-radius:6px;
               ">
              Verify Email
            </a>
            <p style="margin-top:20px;">
              This link expires in 15 minutes.
            </p>
          </div>
        `,
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Error sending verification email',
      );
    }
  }

  async sendPasswordResetEmail(email: string, resetLink: string) {
    await mailTransporter.sendMail({
      from: process.env.MAIL_FROM,
      to: email,
      subject: 'Reset your password | Redimed360',
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>Password Reset 🔐</h2>
          <p>Click the button below to reset your password:</p>
          <a href="${resetLink}"
            style="display:inline-block;padding:12px 20px;background:#dc2626;color:#fff;text-decoration:none;border-radius:6px;">
            Reset Password
          </a>
          <p style="margin-top:20px;">This link expires in 15 minutes.</p>
        </div>
      `,
    });
  }

}
