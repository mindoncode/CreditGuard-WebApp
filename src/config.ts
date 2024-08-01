export const ENVIRONMENT = {
  NAME: import.meta.env.VITE_ENVIRONMENT_NAME,
  APP_BASE_URL: import.meta.env.VITE_APP_BASE_URL,
};
export const HOST_API = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL,
};
export const IDENTITY_IQ = {
  API_BASE_URL: import.meta.env.VITE_IDENTITY_IQ_API_BASE_URL,
  OFFER_CODE: import.meta.env.VITE_IDENTITY_IQ_OFFER_CODE,
  PLAN_CODE: import.meta.env.VITE_IDENTITY_IQ_PLAN_CODE,
};
export const STRIPE = {
  AI_INSIGHTS_PLAN_MONTHLY:
    import.meta.env.VITE_AI_INSIGHTS_PLAN_MONTHLY_PRICE_ID ?? '',
  AI_EMPOWER_PLAN_MONTHLY:
    import.meta.env.VITE_AI_EMPOWER_PLAN_MONTHLY_PRICE_ID ?? '',
  AI_ELITE_PLAN_MONTHLY:
    import.meta.env.VITE_AI_ELITE_PLAN_MONTHLY_PRICE_ID ?? '',
  AI_ENHANCE_PLAN_MONTHLY:
    import.meta.env.VITE_AI_ENHANCE_PLAN_MONTHLY_PRICE_ID ?? '',
  AI_PROTECT_PLAN_MONTHLY:
    import.meta.env.VITE_AI_PROTECT_PLAN_MONTHLY_PRICE_ID ?? '',
};
export const AWS_COGNITO = {
  userPoolId: import.meta.env.VITE_AWS_COGNITO_USER_POOL_ID ?? '',
  userPoolClientId: import.meta.env.VITE_AWS_COGNITO_CLIENT_ID ?? '',
};

export const AI_HOST_API = {
  BASE_URL: import.meta.env.VITE_AI_API_BASE_URL ?? '',
};
