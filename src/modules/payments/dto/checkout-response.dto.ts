import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Respuesta de POST /doctor/payments/create-checkout (Stripe).
 * Redirigir al usuario a checkoutUrl cuando exista.
 */
export class CheckoutResponseDto {
  @ApiProperty({ example: 'uuid-payment', description: 'ID del pago creado' })
  paymentId: string;

  @ApiProperty({
    example: 'https://checkout.stripe.com/...',
    nullable: true,
    description: 'URL de Stripe Checkout. null si Stripe no está configurado.',
  })
  checkoutUrl: string | null;

  @ApiPropertyOptional({
    example: 'cs_xxx',
    description: 'ID de la sesión de Stripe (cuando Stripe está configurado)',
  })
  sessionId?: string;

  @ApiPropertyOptional({
    example: 'Stripe no configurado. Configure STRIPE_SECRET_KEY.',
    description: 'Mensaje cuando checkoutUrl es null',
  })
  message?: string;
}
