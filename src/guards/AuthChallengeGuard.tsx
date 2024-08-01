import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import LoadingScreen from '../components/LoadingScreen';
import useAuth from '../hooks/useAuth';
import { PATH_AUTH } from '../routes/paths';

const AuthChallengeGuardPropTypes = {
  children: PropTypes.node.isRequired,
  type: PropTypes.arrayOf(PropTypes.string).isRequired,
  redirectUrl: PropTypes.string,
};

type AuthChallengeGuardTypes = InferProps<typeof AuthChallengeGuardPropTypes>;

function AuthChallengeGuard({
  children,
  type,
  redirectUrl,
}: AuthChallengeGuardTypes) {
  const { isInitialized, nextStep } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (!nextStep?.type || !type.includes(nextStep.type)) {
      navigate(redirectUrl || PATH_AUTH.login);
    }
  }, [nextStep]);

  if (!isInitialized) {
    return <LoadingScreen />;
  }

  return <Box>{children}</Box>;
}

AuthChallengeGuard.propTypes = AuthChallengeGuardPropTypes;

AuthChallengeGuard.defaultProps = {
  redirectUrl: PATH_AUTH.login,
};

export default AuthChallengeGuard;
