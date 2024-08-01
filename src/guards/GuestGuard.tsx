import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import LoadingScreen from '../components/LoadingScreen';
import { AuthChallenge } from '../contexts/CognitoContext';
import useAuth from '../hooks/useAuth';
import useNavigateParams from '../hooks/useNavigateParams';
import { PATH_AUTH, PATH_DASHBOARD } from '../routes/paths';

const GuestGuardPropTypes = {
  children: PropTypes.node.isRequired,
};

type GuestGuardTypes = InferProps<typeof GuestGuardPropTypes>;

function GuestGuard({ children }: GuestGuardTypes) {
  const { isAuthenticated, userData, isInitialized, nextStep } = useAuth();

  const location = useLocation();

  const navigateParams = useNavigateParams();

  useEffect(() => {
    if (!isAuthenticated && nextStep) {
      if (nextStep.type === AuthChallenge.PASSWORD_RESET_REQUIRED) {
        navigateParams(PATH_AUTH.resetPassword, {});
      }
    }
  }, [isAuthenticated, nextStep]);

  if (!isInitialized) {
    return <LoadingScreen />;
  }

  if (isAuthenticated && userData?.isUserVerified) {
    const returnTo = new URLSearchParams(location.search).get('returnTo');
    if (returnTo) {
      return <Navigate to={returnTo} />;
    }
    return <Navigate to={PATH_DASHBOARD.root} />;
  }
  if (
    isAuthenticated &&
    !userData?.isUserVerified &&
    location.pathname !== PATH_AUTH.register
  ) {
    return <Navigate to={PATH_AUTH.register} />;
  }
  return <Box>{children}</Box>;
}

GuestGuard.propTypes = GuestGuardPropTypes;

export default GuestGuard;
