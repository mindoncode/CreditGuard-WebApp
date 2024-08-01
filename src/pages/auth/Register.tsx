import { Container } from '@mui/material';
import React from 'react';

import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import RegisterUser from '../../sections/auth/register';

function Register() {
  const isMobile = useResponsive('down', 'sm');

  return (
    <Page title='Register'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='md:!max-w-[1440px] min-h-screen md:!px-10 !flex lg:!items-center !justify-center'
      >
        <RegisterUser />
      </Container>
    </Page>
  );
}

export default Register;
