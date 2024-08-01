import { Box, Container, Tab, Tabs } from '@mui/material';
import React from 'react';

import { CustomTabPanel, Text } from '../../components';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import AccountReport from '../../sections/dashboard/reports/AccountReports';
import CreditReports from '../../sections/dashboard/reports/credit-report';
import ScoreSimulator from '../../sections/dashboard/reports/ScoreSimulator';
import ScoreTracker from '../../sections/dashboard/reports/ScoreTracker';
import { COLORS } from '../../utils';

function Reports() {
  const isMobile = useResponsive('down', 'sm');

  const [value, setValue] = React.useState(0);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <Page title='Reports'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 pb-[105px]'
      >
        <Text
          classes='!font-bold !text-[32px] md:!text-[50px] text-white !leading-[65px] px-4 md:px-0'
          title='Reports'
          reduce='50'
        />
        <Box className='flex !flex-col gap-0 md:gap-[30px] !pt-4 md:!pt-2 w-full'>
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
                label='Credit Reports'
                className='!text-white-70 !text-sm md:!px-0 !mr-8 !py-6 !normal-case !px-0 md:!min-w-[90px] !min-w-fit !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Checking Account Report'
                className='!text-white-70 !text-sm   md:!px-0 !mr-8 !normal-case !px-0  !font-normal !min-w-fit '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Score Tracker'
                className='!text-white-70 !text-sm md:!px-0 !mr-8 !py-6 !normal-case ml-0 md:!min-w-[90px] !min-w-fit !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Score Simulator'
                className='!text-white-70 !text-sm  md:!px-0 !normal-case !px-0   !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <CreditReports />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <AccountReport />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <ScoreTracker />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={3}>
            <ScoreSimulator />
          </CustomTabPanel>
        </Box>
      </Container>
    </Page>
  );
}

export default Reports;
