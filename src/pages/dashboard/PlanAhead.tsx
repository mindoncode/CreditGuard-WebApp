import { Box, Container, Tab, Tabs } from '@mui/material';
import React from 'react';

import { CustomTabPanel, Text } from '../../components';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import FamilyProtectionTab from '../../sections/dashboard/plan-ahead/FamilyProtectionTab';
import IdTheftInsuranceTab from '../../sections/dashboard/plan-ahead/IdTheftInsuranceTab';
import JunkMailAndDncListTab from '../../sections/dashboard/plan-ahead/JunkMailAndDncListTab';
import LostWalletTab from '../../sections/dashboard/plan-ahead/LostWalletTab';
import { COLORS } from '../../utils';

function PlanAhead() {
  const isMobile = useResponsive('down', 'sm');

  const [value, setValue] = React.useState(0);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <Page title='PlanAhead'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 pb-[105px]'
      >
        <Text
          classes='!font-bold !text-[32px] md:!text-[50px] text-white !leading-[41.6px]  md:!leading-[65px] px-4 md:px-0 !-tracking-[0.01em]'
          title='Plan Ahead'
          kind='lgTitle'
          reduce='50'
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
                label='Lost Wallet'
                className='!text-white-70 !text-sm md:!px-0 !mr-8 !py-6 !normal-case !px-0 !min-w-fit !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Junk Mail & DNC List'
                className='!text-white-70 !text-sm   md:!px-0 !mr-8 !normal-case !px-0  !font-normal !min-w-fit '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='ID Theft Insurance'
                className='!text-white-70 !text-sm md:!px-0 !mr-8 !py-6 !normal-case ml-0 md:!min-w-[90px] !min-w-fit !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
              <Tab
                label='Family Protection'
                className='!text-white-70 !text-sm  md:!px-0 !normal-case !px-0   !font-normal '
                sx={{ letterSpacing: '-0.08px' }}
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0} classes='!pt-[64px]'>
            <LostWalletTab />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1} classes='!pt-[64px]'>
            <JunkMailAndDncListTab />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2} classes='!pt-[64px]'>
            <IdTheftInsuranceTab />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={3} classes='!pt-[64px]'>
            <FamilyProtectionTab />
          </CustomTabPanel>
        </Box>
      </Container>
    </Page>
  );
}

export default PlanAhead;
