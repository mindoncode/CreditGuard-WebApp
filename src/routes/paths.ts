function path(root: string, subLink: string): string {
  return `${root}${subLink}`;
}

const ROOTS_DASHBOARD = '/dashboard';
const ROOTS_USER = '/user';
const ROOTS_AUTH = '/auth';

export const PATH_DASHBOARD = {
  root: ROOTS_DASHBOARD,
  general: {
    home: path(ROOTS_DASHBOARD, '/home'),
    reports: path(ROOTS_DASHBOARD, '/reports'),
    monitoring: path(ROOTS_DASHBOARD, '/monitoring'),
    planAhead: path(ROOTS_DASHBOARD, '/plan-ahead'),
    advisor: path(ROOTS_DASHBOARD, '/advisor/new'),
    advisorOrigin: path(ROOTS_DASHBOARD, '/advisor'),
    protection: path(ROOTS_DASHBOARD, '/protection'),
    aiResolution: path(ROOTS_DASHBOARD, '/ai-resolution'),
    accountSettings: path(ROOTS_DASHBOARD, '/account-settings'),
    notifications: path(ROOTS_DASHBOARD, '/notifications'),
    importCreditReport: '/import-credit-report',
    secretQuestions: '/secret-questions',
  },
};

export const PATH_USER = {
  root: ROOTS_USER,
  account: path(ROOTS_USER, '/account'),
};

export const PATH_AUTH = {
  root: ROOTS_AUTH,
  login: path(ROOTS_AUTH, '/login'),
  register: path(ROOTS_AUTH, '/register'),
  forgetPassword: path(ROOTS_AUTH, '/forget-password'),
  resetPassword: path(ROOTS_AUTH, '/reset-password'),
  verifyCode: path(ROOTS_AUTH, '/verify-code'),
};

export const PATH_HOME = {
  root: '/',
  aboutUs: '/about-us',
  contactUs: '/contact-us',
  faqs: '/faqs',
  pricing: '/pricing',
  termsAndConditions: '/terms-and-conditions',
  privacyPolicy: '/privacy-policy',
  otherElectronicCommunications: '/other-electronic-communications',
  comingSoon: '/coming-soon',
  underMaintenance: '/under-maintenance',
  Error404: '/404',
};
