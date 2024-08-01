import { Box, Typography } from '@mui/material';
import React from 'react';

import LoginImg from '../../../public/images/LoginImage.svg';
import CustomImage from '../../components/CustomImage';
import Page from '../../components/Page';
import AuthInfographicsPanel from '../../sections/auth/AuthInfographicsPanel';
import ResetPasswordForm from '../../sections/auth/reset-password';

function ResetPassword() {
  return (
    <Page title='Forgot password'>
      <AuthInfographicsPanel
        sideImg={<CustomImage src={LoginImg} height='auto' maxWidth='100%' />}
      >
        <Box>
          <Typography variant='h2' sx={{ mt: 1, mb: 2 }}>
            Reset your password
          </Typography>
          <ResetPasswordForm />
        </Box>
      </AuthInfographicsPanel>
    </Page>
  );
}

export default ResetPassword;
