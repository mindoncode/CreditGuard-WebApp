import { Box, Container, Grid, Tab, Tabs } from '@mui/material';
import React from 'react';

import { CustomTabPanel, Text } from '../../components';
import Page from '../../components/Page';
import IdentifyTheftPrevention from '../../sections/dashboard/shield-info/IdentifyTheftPrevention';
import InformationBlock from '../../sections/dashboard/shield-info/InformationBlock';
import { COLORS } from '../../utils';

function ShieldInfo() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  const a11yProps = (index: number) => {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  };

  return (
    <Page title='Shield Info'>
      <Container className='!max-w-[1360px] !px-0 pb-[105px]'>
        <Box className='flex flex-col items-start  px-4 md:px-0'>
          <Text
            classes='!font-bold !text-[40px] md:!text-[50px] text-white md:!leading-[65px] !leading-[50px] z-10'
            title='How to shield against identity'
          />
          <Text
            classes='!font-bold !text-[40px] md:!text-[50px] text-white  md:!leading-[65px] !leading-[50px] z-10'
            title='theft and block false info'
          />
        </Box>
        <Grid container spacing={6} className='pt-12 md:pt-8'>
          <Grid
            item
            sm={12}
            md={12}
            className='flex !flex-col gap-6 !pt-1 md:!pt-8 w-full'
          >
            <Box sx={{ width: '100%' }} className=' !w-full !ml-0  '>
              <Box className='!mx-4 md:!mx-0 md:!mb-[58px]'>
                <Tabs
                  value={value}
                  onChange={handleChange}
                  className='!shadow-[inset_0_-2px_0_#2a2a2a] md:w-[886px]'
                  aria-label='basic tabs example'
                  TabIndicatorProps={{ style: { background: COLORS.red500 } }}
                >
                  <Tab
                    label='§ 605A. Identity Theft Prevention, Fraud Alerts, and Active Duty Alerts'
                    {...a11yProps(0)}
                    className={`
                       !text-sm md:!mr-8 !py-6 !normal-case !px-0 !mr-8  md:!min-w-fit !max-w-[45%] !md:text-center !text-start
                      ${value === 0 ? '!font-medium !text-white' : '!font-normal !text-white-70'}
                    `}
                  />
                  <Tab
                    label='§ 605B. Block of Information Resulting from Identity Theft '
                    {...a11yProps(1)}
                    className={`
                      !text-sm md:!px-0 md:!mr-8 !py-6 !normal-case !px-0 !mr-0  md:!min-w-fit !max-w-[45%] !md:text-center !text-start
                      ${value === 1 ? '!font-medium !text-white' : '!font-normal !text-white-70'}
                    `}
                  />
                </Tabs>
              </Box>
              <CustomTabPanel value={value} index={0}>
                <IdentifyTheftPrevention />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <InformationBlock />
              </CustomTabPanel>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Page>
  );
}

export default ShieldInfo;
