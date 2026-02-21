import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PLAN_FEATURE_KEY } from "src/common/decorators/doctor/require-plan-feature.decorator";
import { DoctorSubscriptionsService } from "src/modules/subscriptions/doctor/doctor-subscriptions.service";
import { SubscriptionPlan } from "src/modules/subscriptions/entities/subscription-plan.entity";

@Injectable()
export class PlanFeatureGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly doctorSubscriptionsService: DoctorSubscriptionsService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Obtenemos la clave del decorador (ej: 'canSeeAnalytics')
    const feature = this.reflector.getAllAndOverride<keyof SubscriptionPlan>(
      PLAN_FEATURE_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Si no se decoró el endpoint, permitimos el acceso
    if (!feature) return true;

    const req = context.switchToHttp().getRequest();
    
    // Ajustado para coincidir con req.user.doctorId usado en el controlador anterior
    const doctorId = req.user?.doctorId; 

    if (!doctorId) {
      throw new ForbiddenException('Usuario no identificado como médico');
    }

    const hasAccess = await this.doctorSubscriptionsService.hasFeature(doctorId, feature);

    if (!hasAccess) {
      // Formateamos el nombre de la feature para que sea legible en el error
      const featureName = feature.replace(/([A-Z])/g, ' $1').toLowerCase();
      throw new ForbiddenException(
        `Tu plan actual no incluye la función: ${featureName}. Por favor actualiza tu suscripción.`,
      );
    }

    return true;
  }
}