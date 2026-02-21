import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import {
  DoctorSubscription
} from './entities/doctor-subscription.entity';
import { SubscriptionStatus } from 'src/common/enums/subscription-status.enum';


@Injectable()
export class SubscriptionExpirationService {
  private readonly logger = new Logger(SubscriptionExpirationService.name);

  constructor(
    @InjectRepository(DoctorSubscription)
    private readonly subRepo: Repository<DoctorSubscription>,
  ) {}

  /**
   * Corre todos los días a las 00:05 AM
   */
  @Cron('5 0 * * *')
  async expireSubscriptions() {
    const now = new Date();

    const result = await this.subRepo.update(
      {
        status: SubscriptionStatus.ACTIVE,
        endsAt: LessThan(now),
      },
      {
        status: SubscriptionStatus.EXPIRED,
      },
    );

    if (result.affected && result.affected > 0) {
      this.logger.log(
        `Suscripciones expiradas: ${result.affected}`,
      );
    }
  }
}
