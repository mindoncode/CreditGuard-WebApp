import { Box, Container, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';

import { CustomTabPanel, Text } from '../../components';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import AIAccounts from '../../sections/dashboard/ai-resolution/ai-accounts';
import DisputeRounds from '../../sections/dashboard/ai-resolution/dispute-rounds';
import { COLORS } from '../../utils';

function AIResolution() {
  const isMobile = useResponsive('down', 'sm');

  const [value, setValue] = useState(0);
  const [isCreate, setIsCreate] = useState<boolean>(false);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  const handleCreate = () => {
    setValue(0);
    setIsCreate(true);
  };

  return (
    <Page title='AIResolution'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 pb-[105px]'
      >
        <Text
          classes='!font-bold !text-[32px] md:!text-[50px] text-white leading-none !leading-[41.8px] md:!leading-[65px] px-4 md:px-0'
          title='AI Dispute Resolutions'
          reduce='50'
        />
        <Box className='flex !flex-col gap-0 md:gap-[30px] !pt-4 md:!pt-2 w-full'>
          <Box className='!mx-4 md:!mx-0'>
            <Tabs
              value={value}
              onChange={handleChange}
              className='!shadow-[inset_0_-2px_0_#2a2a2a] md:w-fit'
              aria-label='basic tabs example'
              TabIndicatorProps={{ style: { background: COLORS.red500 } }}
              sx={{
                '.Mui-selected': {
                  color: `${COLORS.white} !important`,
                },
              }}
            >
              <Tab
                label='Accounts'
                className='!text-white-70 !text-sm md:!px-[20.5px] md:!mr-8 !py-6 !normal-case !font-normal !px-0 !mr-0 md:!min-w-[90px] !min-w-fit'
                sx={{ letterSpacing: '-0.12px' }}
              />
              <Tab
                label='Dispute Rounds'
                className='!text-white-70 !text-sm  md:!px-[33.5px] !normal-case !font-normal !px-0 !ml-[33.5px] md:!ml-0'
                sx={{ letterSpacing: '-0.12px' }}
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <AIAccounts
              isCreate={isCreate}
              onAction={() => setIsCreate(false)}
            />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <DisputeRounds onAction={() => handleCreate()} />
          </CustomTabPanel>
        </Box>
      </Container>
    </Page>
  );
}

export default AIResolution;
