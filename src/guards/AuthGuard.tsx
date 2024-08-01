import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useLocation } from 'react-router-dom';

import LoadingScreen from '../components/LoadingScreen';
import useAuth from '../hooks/useAuth';
import useNavigateParams from '../hooks/useNavigateParams';
import { getSubscriptionThunk } from '../redux/subscription/thunk';
import { getUserThunk } from '../redux/user/thunk';
import { PATH_AUTH, PATH_DASHBOARD } from '../routes/paths';
import { AnyObject } from '../types';
import { PlanType } from '../utils/stripe';

const AuthGuardPropTypes = {
  children: PropTypes.node.isRequired,
  getUser: PropTypes.func.isRequired,
  getSubscription: PropTypes.func.isRequired,
  user: PropTypes.oneOfType([PropTypes.object]),
  subscription: PropTypes.oneOfType([PropTypes.object]),
};

type AuthGuardTypes = InferProps<typeof AuthGuardPropTypes>;

function AuthGuard({
  getUser,
  getSubscription,
  user,
  subscription,
  children,
}: AuthGuardTypes) {
  const { isAuthenticated, isInitialized } = useAuth();
  const { pathname } = useLocation();
  const navigateParams = useNavigateParams();

  const userData: AnyObject = user as AnyObject;
  const subscriptionData: AnyObject = subscription as AnyObject;

  useEffect(() => {
    if (isInitialized) {
      getUser();
      getSubscription();
    }
  }, [isInitialized]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigateParams(PATH_AUTH.login, { returnTo: pathname });
    }
  }, [isAuthenticated, pathname, navigateParams]);

  useEffect(() => {
    if (
      userData.data &&
      subscriptionData.data &&
      !userData.data?.bureauCredentials?.length
    ) {
      if (subscriptionData.data.planType === PlanType.AI_ONLY) {
        navigateParams(PATH_DASHBOARD.general.importCreditReport, {
          returnTo: pathname,
        });
      } else {
        navigateParams(PATH_DASHBOARD.general.secretQuestions, {
          returnTo: pathname,
        });
      }
    }
  }, [userData.data, subscriptionData.data]);

  if (!isInitialized || !userData.data || !subscriptionData.data) {
    return <LoadingScreen />;
  }
  if (!isAuthenticated) {
    return null;
  }

  return <Box>{children}</Box>;
}

AuthGuard.propTypes = AuthGuardPropTypes;

export default connect(
  ({ user, subscription }) => ({
    user,
    subscription,
  }),
  {
    getUser: getUserThunk,
    getSubscription: getSubscriptionThunk,
  },
)(AuthGuard);
