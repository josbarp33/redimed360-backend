import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DoctorSubscription } from "../entities/doctor-subscription.entity";
import { Repository } from "typeorm";
import { SubscriptionPlan } from "../entities/subscription-plan.entity";
import { DoctorProfile } from "src/modules/doctors/entities/doctor-profile.entity";
import { SubscribeDto } from "../dto/subscribe.dto";
import { SubscriptionStatus } from "src/common/enums/subscription-status.enum";
import { CurrencyService } from "src/common/services/currency.service";

@Injectable()
export class DoctorSubscriptionsService {
  constructor(
    @InjectRepository(DoctorSubscription)
    private subRepo: Repository<DoctorSubscription>,

    @InjectRepository(SubscriptionPlan)
    private planRepo: Repository<SubscriptionPlan>,

    @InjectRepository(DoctorProfile)
    private doctorRepo: Repository<DoctorProfile>,

    private currencyService: CurrencyService,
  ) {}

  async getActiveSubscription(doctorId: string) {
    return this.subRepo.findOne({
      where: {
        doctor: { id: doctorId },
        status: SubscriptionStatus.ACTIVE,
      },
      relations: ['plan'],
    });
  }



  async subscribe(doctorId: string, dto: SubscribeDto) {
    const plan = await this.planRepo.findOne({
      where: { id: dto.planId, isActive: true },
    });

    if (!plan) {
      throw new BadRequestException('Plan no disponible');
    }

    return this.activateSubscription(doctorId, dto.planId, Number(plan.price));
  }

  async activateSubscription(
    userId: string,
    planId: string,
    pricePaid: number,
    origin: 'INTERNAL' | 'EXTERNAL' = 'INTERNAL',
  ): Promise<DoctorSubscription> {
    const plan = await this.planRepo.findOne({
      where: { id: planId, isActive: true },
    });

    let doctor: DoctorProfile | null;
    if (origin === 'INTERNAL') {
      doctor = await this.doctorRepo.findOne({ where: { user: { id: userId} }});
    } else {
      doctor = await this.doctorRepo.findOne({ where: { id: userId} });
    }

    if (!doctor) {
      throw new BadRequestException('Doctor not found');
    }

    if (!plan) {
      throw new BadRequestException('Plan no disponible');
    }

    const startsAt = new Date();
    const endsAt = new Date();
    endsAt.setDate(startsAt.getDate() + plan.durationInDays);

    // 1. Creamos la instancia usando .create() para asegurar que TypeORM
    // trate esto como una inserción (INSERT) y no una actualización (UPDATE).
    // 2. Pasamos solo los IDs de las relaciones para evitar que TypeORM intente
    // actualizar las entidades de Doctor o Plan.
    const newSubscription = this.subRepo.create({
      doctor: { id: doctor.id },
      plan: { id: planId },
      status: SubscriptionStatus.ACTIVE,
      startsAt,
      endsAt,
      pricePaid,
    });

    return this.subRepo.save(newSubscription);
  }

  async getLimit(
    doctorId: string,
    limitKey: keyof SubscriptionPlan,
  ): Promise<number> {
    const sub = await this.getActiveSubscription(doctorId);

    if (!sub || !sub.plan) return 0;

    return Number(sub.plan[limitKey] ?? 0);
  }

  /**
   * Obtiene la suscripción ACTIVA. Si no existe, retorna la última registrada.
   * Si el doctor no tiene ninguna, retorna undefined.
   */
  async getCurrentSubscription(userId: string): Promise<DoctorSubscription | undefined> {
    const doctor = await this.doctorRepo.findOne({ where: { user: { id: userId} }});

    if (!doctor) throw new NotFoundException('Doctor not found');

    // 1. Intentamos buscar una suscripción activa
    const activeSub = await this.getActiveSubscription(doctor.id);
    
    if (activeSub) {
      return activeSub;
    }

    // 2. Si no hay activa, buscamos la última adquirida (más reciente por createdAt)
    const lastSub = await this.subRepo.findOne({
      where: { doctor: { id: doctor.id } },
      order: { createdAt: 'DESC' }, // Ordena de más reciente a más antigua
      relations: ['plan'],
    });

    return lastSub ?? undefined;

  }

  /**
   * Verifica si el plan del médico tiene una característica específica habilitada.
   * Este método es usado por el PlanFeatureGuard.
   */
  async hasFeature(
    doctorId: string,
    featureKey: keyof SubscriptionPlan,
  ): Promise<boolean> {
    // Usamos getCurrentSubscription para obtener la mejor suscripción disponible
    const subscription = await this.getCurrentSubscription(doctorId);

    // Si no hay suscripción, no tiene features
    if (!subscription || !subscription.plan) {
      return false;
    }

    const value = subscription.plan[featureKey];

    // Validación:
    // Si es booleano (ej: canSeeAnalytics), retorna su valor.
    // Si es número (ej: maxLocations), consideramos true si es mayor a 0.
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value > 0;
    
    return false;
  }

  /**
   * MÉTODO NUEVO: Obtiene los planes y añade el precio en Bs.
   */
  async getPlans() {
    const plans = await this.planRepo.find({
      where: { isActive: true },
    });

    const exchangeRate = await this.currencyService.getExchangeRate();

    return plans.map((plan) => ({
      ...plan,
      priceBs: plan.price * exchangeRate,
    }));
  }
}