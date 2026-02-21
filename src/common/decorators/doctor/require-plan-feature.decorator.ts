import { SetMetadata } from "@nestjs/common";
import { SubscriptionPlan } from "src/modules/subscriptions/entities/subscription-plan.entity";

export const PLAN_FEATURE_KEY = 'plan_feature';

export const RequirePlanFeature = (feature: keyof SubscriptionPlan) =>
  SetMetadata(PLAN_FEATURE_KEY, feature);
