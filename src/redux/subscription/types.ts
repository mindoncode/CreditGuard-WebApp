import { Plan, PlanState, PlanType } from '../../utils/stripe';

export type Subscription = {
  id: string;
  stripeId: string;
  status: string;
  currentPeriodStart: number;
  currentPeriodEnd: number;
  trialStart: number;
  trialEnd: number;
  cancelAt: number;
  canceledAt: number;
  cancelAtPeriodEnd: number;
  priceId: string;
  productId: string;
  data: object | null;
  createdAt: Date;
  updatedAt: Date;
  planName: Plan;
  planType: PlanType;
  planState: PlanState;
};
