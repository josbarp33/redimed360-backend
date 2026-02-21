import { Controller, Headers, Post, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiExcludeEndpoint } from '@nestjs/swagger';
import { Public } from 'src/common/decorators/public/public.decorator';
import { StripeWebhookService } from './stripe-webhook.service';
import Stripe from 'stripe';

@ApiTags('Payments Webhook')
@Controller('payments/webhook')
export class StripeWebhookController {
  constructor(private readonly service: StripeWebhookService) {}

  @Public()
  @Post('stripe')
  @ApiExcludeEndpoint()
  @ApiOperation({ summary: 'Webhook Stripe (checkout.session.completed). Público, verificado por firma.' })
  @ApiResponse({
    status: 200,
    description: 'Evento procesado. Retorna { received: true }. En error de config: { received, error }.',
    schema: { type: 'object', properties: { received: { type: 'boolean' }, error: { type: 'string' } } },
  })
  @ApiResponse({ status: 400, description: 'Firma inválida o payload corrupto. Retorna { received: false, error }.' })
  async handleStripe(
    @Req() req: { rawBody?: Buffer },
    @Headers('stripe-signature') signature: string,
  ) {
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) {
      return { received: true, error: 'STRIPE_WEBHOOK_SECRET no configurado' };
    }

    const rawBody = req.rawBody;
    if (!rawBody || !Buffer.isBuffer(rawBody)) {
      return { received: false, error: 'rawBody no disponible. Configure express.json({ verify: (req, res, buf) => { req.rawBody = buf; } }) en main.ts.' };
    }

    let event: Stripe.Event;
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');
      event = stripe.webhooks.constructEvent(rawBody, signature, secret);
    } catch (e) {
      const msg = (e as Error).message;
      return { received: false, error: `Firma Stripe inválida: ${msg}` };
    }

    if (event.type === 'checkout.session.completed') {
      await this.service.handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
    }

    return { received: true };
  }
}
