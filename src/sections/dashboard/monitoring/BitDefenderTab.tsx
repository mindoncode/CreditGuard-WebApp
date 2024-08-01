import { Box, Grid } from '@mui/material';
import React, { useState } from 'react';
import { connect } from 'react-redux';

import { CardWithContainer, Text } from '../../../components';
import {
  androidPerformanceData,
  androidPremiumVPNData,
  androidPrivacyData,
  androidProtectionData,
  iosPremiumVPNData,
  iosPrivacyData,
  iosProtectionData,
  macPerformanceData,
  macPremiumVPNData,
  macPrivacyData,
  macProtectionData,
  windowsPerformanceData,
  windowsPremiumVPNData,
  windowsPrivacyData,
  windowsProtectionData,
} from '../../../utils/data';
import { Plan } from '../../../utils/stripe';
import BitDefenderResponsiveTable from './bit-defender-responsive-table';
import BitDefenderTable from './bit-defender-table';
import OSButtonGroup from './OSButtonGroup';
import OSCard from './OSCard';

function BitDefenderTab({ user, subscription }: any) {
  const [planType, setPlanType] = useState('windows');
  const [showArray, setShowArray] = useState(Array(15).fill(false));

  const handleClick = (id: number) => {
    setShowArray((v) =>
      v.map((item, idx) => {
        if (idx === id) return !item;
        return item;
      }),
    );
  };

  const bitDefenderdata = {
    id: 1,
    product: 'Bitdefender Total Security with Premium VPN',
    devices: 5,
    status: 'Pending',
    buttonText: 'Activate',
    onClick: () => {
      window.open(
        'https://login.bitdefender.com/central/login.html?lang=en_US',
        '_blank',
      );
    },
  };

  if (
    user.data?.bitdefenderSubscriptionStatus === 'subscribed' &&
    user.data?.bitdefenderStatus === 'confirmed'
  ) {
    bitDefenderdata.status = 'Active';
    bitDefenderdata.buttonText = 'Access portal';
  } else if (
    user.data?.bitdefenderSubscriptionStatus === 'subscribed' &&
    user.data?.bitdefenderStatus === 'created'
  ) {
    bitDefenderdata.status = 'Pending';
    bitDefenderdata.buttonText = 'Activate';
  } else if (
    user.data?.bitdefenderSubscriptionStatus === 'not-subscribed' &&
    user.data?.bitdefenderStatus === 'not-created'
  ) {
    if (subscription.data?.planName === Plan.INSIGHTS) {
      bitDefenderdata.status = 'Not Available';
      bitDefenderdata.buttonText = 'Add to my plan';
    } else {
      bitDefenderdata.status = 'Pending';
      bitDefenderdata.buttonText = 'Activate';
    }
  }

  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-10'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text
              title='Bitdefender® Total Security with Premium VPN'
              kind='title1'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='Bitdefender Total Security with VPN is a complete package that covers cybersecurity for your Windows, macOS, Android, and iOS. It delivers easy device management with Bitdefender Central via web, Android and iOS apps. In addition, Bitdefender Total Security with VPN also includes unlimited VPN traffic for complete online privacy.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
        <Box className='flex flex-col gap-6'>
          <Text
            title='Bitdefender Subscription Information'
            kind='subtitle1'
            classes='!text-gray-800'
          />
          <CardWithContainer
            bg='gray'
            classes='hidden md:flex h-full w-full !pt-2 !px-2 !pb-0'
          >
            <BitDefenderTable data={[bitDefenderdata]} />
          </CardWithContainer>
          <CardWithContainer
            bg='gray'
            classes='md:hidden h-full w-full !pt-2 !px-2 !pb-0'
          >
            <BitDefenderResponsiveTable data={[bitDefenderdata]} />
          </CardWithContainer>
        </Box>
        <Box className='flex flex-col gap-8'>
          <Box className='flex flex-col gap-2'>
            <Text title='Features' kind='subtitle1' classes='!text-gray-800' />
            <Text
              title='Select an OS to find out more:'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          <Box className='flex flex-col gap-6'>
            <OSButtonGroup type={planType} setType={setPlanType} />
            {planType === 'windows' && (
              <Grid container spacing={2}>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={windowsProtectionData}
                    show={showArray[0]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={windowsPrivacyData}
                    show={showArray[1]}
                    handleClick={handleClick}
                  />
                </Grid>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={windowsPerformanceData}
                    show={showArray[2]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={windowsPremiumVPNData}
                    show={showArray[3]}
                    handleClick={handleClick}
                  />
                </Grid>
              </Grid>
            )}
            {planType === 'mac-x' && (
              <Grid container spacing={2}>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={macProtectionData}
                    show={showArray[4]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={macPrivacyData}
                    show={showArray[5]}
                    handleClick={handleClick}
                  />
                </Grid>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={macPerformanceData}
                    show={showArray[6]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={macPremiumVPNData}
                    show={showArray[7]}
                    handleClick={handleClick}
                  />
                </Grid>
              </Grid>
            )}
            {planType === 'android' && (
              <Grid container spacing={2}>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={androidProtectionData}
                    show={showArray[8]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={androidPrivacyData}
                    show={showArray[9]}
                    handleClick={handleClick}
                  />
                </Grid>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={androidPerformanceData}
                    show={showArray[10]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={androidPremiumVPNData}
                    show={showArray[11]}
                    handleClick={handleClick}
                  />
                </Grid>
              </Grid>
            )}
            {planType === 'ios' && (
              <Grid container spacing={2}>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={iosProtectionData}
                    show={showArray[12]}
                    handleClick={handleClick}
                  />
                  <OSCard
                    data={iosPremiumVPNData}
                    show={showArray[14]}
                    handleClick={handleClick}
                  />
                </Grid>
                <Grid item xs={12} md={6} className='!flex !flex-col !gap-6'>
                  <OSCard
                    data={iosPrivacyData}
                    show={showArray[13]}
                    handleClick={handleClick}
                  />
                </Grid>
              </Grid>
            )}
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default connect(
  ({ user, subscription }) => ({
    user,
    subscription,
  }),
  {},
)(BitDefenderTab);
