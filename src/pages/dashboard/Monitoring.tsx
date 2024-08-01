import { Box, Container, Tab, Tabs } from '@mui/material';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';

import { CardWithContainer, CustomTabPanel, Text } from '../../components';
import LoadingScreen from '../../components/LoadingScreen';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import { getAlertsThunk } from '../../redux/alert/thunk';
import BitDefenderTab from '../../sections/dashboard/monitoring/BitDefenderTab';
import CreditMonitoringTab from '../../sections/dashboard/monitoring/CreditMonitoringTab';
import IdentityMonitoringTab from '../../sections/dashboard/monitoring/IdentityMonitoringTab';
import ScoreMonitoringTab from '../../sections/dashboard/monitoring/ScoreMonitoringTab';
import { AnyObject } from '../../types';
import { COLORS } from '../../utils';

function Monitoring({ getAlerts, alert }: AnyObject) {
  useEffect(() => {
    getAlerts();
  }, []);

  const isMobile = useResponsive('down', 'sm');

  const [value, setValue] = React.useState(0);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <Page title='Monitoring'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 pb-[105px]'
      >
        <Text
          classes='!font-bold !text-[32px] md:!text-[50px] text-white !leading-[41.6px]  md:!leading-[65px] px-4 md:px-0 !-tracking-[0.01em]'
          title='Monitoring'
        />

        <Box className='flex !flex-col gap-0 md:gap-[30px] !pt-2 md:!pt-2 w-full'>
          <Box className='!mx-4 md:!mx-0'>
            <Tabs
              value={value}
              onChange={handleChange}
              className='!shadow-[inset_0_-2px_0_#2a2a2a] md:w-fit'
              aria-label='basic tabs example'
              TabIndicatorProps={{ style: { background: '#DC425F' } }}
              variant='scrollable'
              sx={{
                '.Mui-selected': {
                  color: `${COLORS.white} !important`,
                },
              }}
            >
              <Tab
                label='Credit Monitoring'
                className='!text-white-70 !text-sm md:!px-0 !mr-8 !py-6 !normal-case !px-0 !min-w-fit !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Identity Monitoring'
                className='!text-white-70 !text-sm   md:!px-0 !mr-8 !normal-case !px-0  !font-normal !min-w-fit '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Score Monitoring'
                className='!text-white-70 !text-sm md:!px-0 !mr-8 !py-6 !normal-case ml-0 md:!min-w-[90px] !min-w-fit !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Bitdefender'
                className='!text-white-70 !text-sm  md:!px-0 !normal-case !px-0   !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
            </Tabs>
          </Box>
          {!alert.data || alert.status === 'loading' ? (
            <Box className={`md:!pt-0 pt-[46px] `}>
              <CardWithContainer>
                <Box className='flex flex-col gap-[40px]'>
                  <LoadingScreen isFullScreen={false} />
                </Box>
              </CardWithContainer>
            </Box>
          ) : (
            <Box>
              <CustomTabPanel value={value} index={0}>
                <CreditMonitoringTab alert={alert} />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <IdentityMonitoringTab alert={alert} />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={2}>
                <ScoreMonitoringTab alert={alert} />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={3}>
                <BitDefenderTab />
              </CustomTabPanel>
            </Box>
          )}
        </Box>
      </Container>
    </Page>
  );
}

export default connect(
  ({ alert }) => ({
    alert,
  }),
  {
    getAlerts: getAlertsThunk,
  },
)(Monitoring);
