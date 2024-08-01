import React, { type ComponentType, lazy, Suspense } from 'react';
import { Navigate, useLocation, useRoutes } from 'react-router-dom';

import LoadingScreen from '../components/LoadingScreen';
import { AuthChallenge } from '../contexts/CognitoContext';
import AuthChallengeGuard from '../guards/AuthChallengeGuard';
import AuthGuard from '../guards/AuthGuard';
import GuestGuard from '../guards/GuestGuard';
import AIIDProLayout from '../layouts/aiidpro';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/dashboard';
import AIIDProDisputeResolutions from '../pages/aiidpro/AIIDProDisputeResolutions';
import AIIDProTheftRecovery from '../pages/aiidpro/AIIDProTheftRecovery';
import ForgetPassword from '../pages/auth/ForgotPassword';
import SecretQuestions from '../pages/auth/SecretQuestions';
import Notifications from '../pages/dashboard/Notifications';
import ShieldInfo from '../pages/dashboard/ShieldInfo';
import { type Any } from '../types';
import { PATH_DASHBOARD } from './paths';

const Loadable = (Component: ComponentType<Any>) => {
  function suspense(props: Any) {
    const { pathname } = useLocation();

    return (
      <Suspense
        fallback={
          <LoadingScreen
            isFullScreen={!pathname.startsWith(PATH_DASHBOARD.root)}
          />
        }
      >
        <Component {...props} />
      </Suspense>
    );
  }
  return suspense;
};

const DashboardHome = Loadable(
  lazy(async () => import('../pages/dashboard/Home')),
);
const DashboardReports = Loadable(
  lazy(async () => import('../pages/dashboard/Reports')),
);
const DashboardMonitoring = Loadable(
  lazy(async () => import('../pages/dashboard/Monitoring')),
);
const DashboardPlanAhead = Loadable(
  lazy(async () => import('../pages/dashboard/PlanAhead')),
);
const DashboardAdvisor = Loadable(
  lazy(async () => import('../pages/dashboard/Advisor')),
);
const DashboardProtection = Loadable(
  lazy(async () => import('../pages/dashboard/Protection')),
);
const DashboardAIResolution = Loadable(
  lazy(async () => import('../pages/dashboard/AIResolution')),
);
const AccountSettings = Loadable(
  lazy(async () => import('../pages/dashboard/AccountSetting')),
);
const Login = Loadable(lazy(async () => import('../pages/auth/Login')));
const Register = Loadable(lazy(async () => import('../pages/auth/Register')));
const ReportImport = Loadable(
  lazy(async () => import('../pages/auth/CreditReportImport')),
);
const ResetPassword = Loadable(
  lazy(async () => import('../pages/auth/ResetPassword')),
);
const ComingSoon = Loadable(lazy(async () => import('../pages/ComingSoon')));
const UnderMaintenance = Loadable(
  lazy(async () => import('../pages/UnderMaintenance')),
);
const Error = Loadable(lazy(async () => import('../pages/Error')));

export default function Router() {
  return useRoutes([
    {
      path: 'auth',
      element: (
        <GuestGuard>
          <AuthLayout />
        </GuestGuard>
      ),
      children: [
        { path: 'login', element: <Login /> },
        { path: 'register', element: <Register /> },
        { path: 'forget-password', element: <ForgetPassword /> },
        {
          path: 'reset-password',
          element: (
            <AuthChallengeGuard type={[AuthChallenge.PASSWORD_RESET_REQUIRED]}>
              <ResetPassword />
            </AuthChallengeGuard>
          ),
        },
        { path: '', element: <Navigate to='/auth/login' replace /> },
      ],
    },
    {
      path: 'import-credit-report',
      element: (
        <AuthGuard>
          <ReportImport />
        </AuthGuard>
      ),
    },
    {
      path: 'secret-questions',
      element: (
        <AuthGuard>
          <SecretQuestions />
        </AuthGuard>
      ),
    },
    {
      path: 'dashboard',
      element: (
        <AuthGuard>
          <DashboardLayout />
        </AuthGuard>
      ),
      children: [
        { path: 'home', element: <DashboardHome /> },
        { path: 'reports', element: <DashboardReports /> },
        { path: 'monitoring', element: <DashboardMonitoring /> },
        { path: 'plan-ahead', element: <DashboardPlanAhead /> },
        { path: 'advisor/new', element: <DashboardAdvisor /> },
        { path: 'advisor/prompts/insight', element: <DashboardAdvisor /> },
        {
          path: 'advisor/prompts/financialLiteracy',
          element: <DashboardAdvisor />,
        },
        {
          path: 'advisor/prompts/fcra-empowerment',
          element: <DashboardAdvisor />,
        },
        {
          path: 'advisor/prompts/identifyTheft',
          element: <DashboardAdvisor />,
        },
        { path: 'advisor/prompts/recovery', element: <DashboardAdvisor /> },
        {
          path: 'advisor/prompts/entrepreneurs',
          element: <DashboardAdvisor />,
        },
        { path: 'advisor/all-prompts', element: <DashboardAdvisor /> },
        { path: 'advisor/chat/:id', element: <DashboardAdvisor /> },
        { path: 'protection', element: <DashboardProtection /> },
        { path: 'shield-info', element: <ShieldInfo /> },
        { path: 'ai-resolution', element: <DashboardAIResolution /> },
        { path: 'account-settings', element: <AccountSettings /> },
        { path: 'notifications', element: <Notifications /> },
        { path: '', element: <Navigate to='/dashboard/home' replace /> },
      ],
    },
    {
      path: 'aiidpro',
      element: (
        // <AuthGuard>
        <AIIDProLayout />
        // </AuthGuard>
      ),
      children: [
        { path: 'theft-recovery', element: <AIIDProTheftRecovery /> },
        { path: 'dispute-resolutions', element: <AIIDProDisputeResolutions /> },
        { path: '', element: <Navigate to='/aiidpro/home' replace /> },
      ],
    },
    {
      path: '/',
      element: <Navigate to='/dashboard' replace />,
      children: [
        { path: 'coming-soon', element: <ComingSoon /> },
        { path: 'under-maintenance', element: <UnderMaintenance /> },
        { path: '404', element: <Error code={404} /> },
      ],
    },
    { path: '*', element: <Navigate to='/404' replace /> },
  ]);
}

export const insightTyps = [
  'Credit Score Management',
  'Loan and Interest Rates',
  'Identity Theft and Fraud',
  'Collections and Delinquencies',
  'Credit Utilization',
  'Credit Inquiries',
  'Account History and Types',
  'Public Records and Legal Aspects',
  'Automotive Purchasing',
  'Home Purchasing',
];
