import { toast } from '../components/NotiStackProvider';
import { STRIPE } from '../config';
import { ICONS } from '.';
import http from './http';

export enum Plan {
  CREDIT_MONITORING,
  FTC_THEFT,
  INSIGHTS,
}

export enum PlanType {
  GENERAL,
  AI_ONLY,
}

export enum PlanState {
  TRIAL,
  PAID,
  EXPIRED,
}

export const stripePlans = [
  {
    name: 'ai-insights-plan',
    priceId: STRIPE.AI_INSIGHTS_PLAN_MONTHLY,
    label: 'AI Insight Plan',
    type: PlanType.GENERAL,
    plan: Plan.INSIGHTS,
    recommended: false,
    trialAvailable: true,
    icon: ICONS.chartPieIcon,
    price: '$32.99',
    feature: [
      {
        heading: 'AI Advisor:',
        context: 'Bespoke financial insights and strategies',
      },
      {
        heading: '24/7 Triple-Bureau Credit Monitoring:',
        context: 'Equifax, Experian, TransUnion',
      },
      {
        heading: 'Advanced Dark Web Scanning:',
        context: 'Identity protection',
      },
      {
        heading: 'Personal Identifier Monitoring:',
        context: 'SSN, Drivers License, Passport',
      },
      {
        heading: 'Alerts:',
        context: 'Email, Phone, Address changes',
      },
      {
        heading: '$1M Identity Theft Insurance:',
        context: 'Financial coverage and peace of mind',
      },
      {
        heading: 'Credit Score Simulator:',
        context: 'AI-driven tools for score scenarios',
      },
      {
        heading: 'Real-time Notifications:',
        context: 'Stay informed of credit changes',
      },
    ],
    previousFeature: {
      heading: null,
      text: null,
    },
  },
  {
    name: 'ai-empower-plan',
    priceId: STRIPE.AI_EMPOWER_PLAN_MONTHLY,
    label: 'AI Empower Plan',
    type: PlanType.GENERAL,
    plan: Plan.CREDIT_MONITORING,
    recommended: true,
    trialAvailable: true,
    icon: ICONS.activityStarSquareIcon,
    price: '$99.99',
    feature: [
      {
        heading: 'Automated Dispute Resolution:',
        context: 'AI-driven, attorney-grade precision',
      },
      {
        heading: 'Enhanced Monitoring:',
        context: 'Bank and credit card account vigilance',
      },
      {
        heading: 'Priority Customer Support:',
        context: 'Fast, comprehensive assistance',
      },
      {
        heading: 'Tailored Credit Strategies:',
        context: 'AI-crafted plans for credit improvement',
      },
      {
        heading: 'Professional Legal Insight:',
        context: 'AI familiarity with credit laws',
      },
      {
        heading: 'Secure Data Handling:',
        context: 'Robust encryption and privacy',
      },
    ],
    previousFeature: {
      heading: null,
      text: 'Includes AI Insight Plan Features',
    },
  },
  {
    name: 'ai-elite-plan',
    priceId: STRIPE.AI_ELITE_PLAN_MONTHLY,
    label: 'AI Elite Plan',
    type: PlanType.GENERAL,
    plan: Plan.FTC_THEFT,
    recommended: false,
    trialAvailable: true,
    icon: ICONS.crownAltIcon,
    price: '$149.99',
    feature: [
      {
        heading: 'Comprehensive Identity Theft Recovery:',
        context: 'In-depth, AI-driven support',
      },
      {
        heading: 'Tailored Case Management:',
        context: 'Personalized credit and identity assistance',
      },
      {
        heading: 'Attorney-Grade Dispute Documentation:',
        context: 'Highest standard resolutions',
      },
      {
        heading: 'In-Depth Recovery Guide: ',
        context: 'Step-by-step identity theft assistance',
      },
      {
        heading: 'Enhanced Security Protocols:',
        context: 'Advanced protection for your data',
      },
      {
        heading: 'Priority Case Handling:',
        context: 'Expedited response for urgent matters',
      },
    ],
    previousFeature: {
      heading: null,
      text: 'All Features of AI Empower Plan',
    },
  },
  {
    name: 'ai-enhance-plan',
    priceId: STRIPE.AI_ENHANCE_PLAN_MONTHLY,
    label: 'AI Enhance Plan',
    type: PlanType.AI_ONLY,
    plan: Plan.CREDIT_MONITORING,
    recommended: false,
    trialAvailable: false,
    icon: ICONS.cpuIcon,
    price: '$79.99',

    feature: [
      {
        heading: 'Bespoke AI Advisor:',
        context: 'Tailored financial insights and strategies',
      },
      {
        heading: 'Automated Dispute Resolution: ',
        context: 'Precision-crafted, legally informed solutions.',
      },
      {
        heading: 'Seamless Integration:',
        context: 'Enhances existing credit monitoring with AI analysis.',
      },
      {
        heading: 'Real-time Credit Insights: ',
        context: 'Immediate, AI-driven updates.',
      },
      {
        heading: 'Advanced Security Measures:',
        context: 'Cutting-edge data protection.',
      },
    ],
    previousFeature: {
      heading: null,
      text: null,
    },
  },
  {
    name: 'ai-protect-plan',
    priceId: STRIPE.AI_PROTECT_PLAN_MONTHLY,
    label: 'AI Protect Plan',
    type: PlanType.AI_ONLY,
    plan: Plan.FTC_THEFT,
    recommended: false,
    trialAvailable: false,
    icon: ICONS.shieldStarIcon,
    price: '$129.99',
    feature: [
      {
        heading: 'Comprehensive Identity Theft Recovery:',
        context: 'AI-driven tools and attorney-grade documentation.',
      },
      {
        heading: 'All AI Enhance Features:',
        context: 'Plus significant identity theft recovery capabilities.',
      },
      {
        heading: 'Direct Expert Support:',
        context: ' Tailored assistance for complex issues.',
      },
    ],
    previousFeature: {
      heading: 'All AI Enhance Features:',
      text: 'Incorporates every benefit of the AI Enhance Plan, adding significant depth with identity theft recovery capabilities.',
    },
  },
];

export const getStripePlan = (planData: string | null) => {
  return (
    stripePlans.find(
      (plan) => plan.name === planData || plan.priceId === planData,
    ) ?? stripePlans.find((plan) => plan.recommended === true)
  );
};

export const getStripePlanState = (status: string | null) => {
  return status === 'trialing' ? PlanState.TRIAL : PlanState.PAID;
};

export const updateStripePlan = async (returnUrl: string) => {
  try {
    const response = await http.post('/subscriptions/portal-session', {
      returnUrl,
    });
    window.location.href = response.data.url;
  } catch (error: any) {
    toast.error(error.message || 'Something went wrong');
  }
};

export const endStripeTrialPlan = async (returnUrl: string) => {
  try {
    const response = await http.post('/subscriptions/end-trial', {
      returnUrl,
    });
    window.location.href = response.data.url;
  } catch (error: any) {
    toast.error(error.message || 'Someting went wrong');
  }
};
