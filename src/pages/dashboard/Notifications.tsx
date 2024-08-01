import { Container } from '@mui/material';
import React from 'react';

import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import Notification from '../../sections/dashboard/notification/notification';

function Notifications() {
  const isMobile = useResponsive('down', 'sm');

  return (
    <Page title='Notifications'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 pb-[105px]'
      >
        <Notification />
      </Container>
    </Page>
  );
}

export default Notifications;
