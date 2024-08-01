import { Box, Container } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Image, Text } from '../../components';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import ForgetPasswordForm from '../../sections/auth/forget-password';
import { ICONS, IMAGES } from '../../utils';

function ForgetPassword() {
  const navigate = useNavigate();
  const isMobile = useResponsive('down', 'sm');

  return (
    <Page title='Forgot password'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='md:!max-w-[1440px] min-h-screen md:!px-10 !flex !items-center !justify-center'
      >
        <Box className='w-full flex flex-col xl:flex-row !gap-[20px] xl:!gap-0 justify-between !py-10 md:!py-[22px] xl:!h-[860px]'>
          <Box className='flex flex-col xl:py-[18px] xl:w-[553px] xl:mr-6'>
            <Image source={IMAGES.authLogo} classes='w-[200px] h-[21px]' />
            <Box className='flex flex-col gap-[56px] mt-[56px] xl:mt-[60px]'>
              <Box className='flex flex-col'>
                <Box
                  className='flex flex-row gap-2 h-6 w-[130px] rounded-3xl cursor-pointer items-center !mb-1'
                  onClick={() => navigate(-1)}
                >
                  <Image source={ICONS.leftArrowSmallIcon} classes='w-6 h-6' />
                  <Text
                    title='Go back'
                    kind='content'
                    classes='!text-gray-500 '
                  />
                </Box>
                <Box className='flex flex-col'>
                  <Text title='Forgot your' kind='lgTitle' />
                  <Text title='password?' kind='lgTitle' />
                </Box>
                <Text
                  title='No problem, enter your email and we’ll send you instructions'
                  classes='!text-gray-500 !mt-4'
                />
              </Box>
              <ForgetPasswordForm />
            </Box>
          </Box>
          <Box
            className='flex flex-col relative !rounded-[33px] !mt-8 xl:!mt-4 
            bg-gray-900 xl:min-w-[668px] h-[446px]  xl:h-[780px] !px-[25px] 
            !py-8 xl:!py-[51px] md:!px-[156px] items-center'
          >
            <Image
              source={IMAGES.rightAdv}
              classes=' absolute top-0  w-full !h-full fit-content !rounded-[33px] '
            />
            <Box className='flex flex-col gap-8 xl:gap-[59px] !z-0'>
              <Box className='flex justify-center'>
                <Image
                  source={IMAGES.shieldBgImage}
                  classes='w-[146px] h-[170.56px] xl:w-[286px] xl:h-[339px]'
                />
              </Box>
              <Box className='flex flex-col z-0 w-full items-center justify-center'>
                <Box className='flex flex-col gap-2 xl:gap-8  xl:w-[356px] !justify-center !text-center'>
                  <Text
                    title='Welcome to AIIDPRO'
                    kind='title1'
                    classes='!text-white !text-[20px] md:!text-[32px]'
                  />
                  <Box className='flex flex-col xl:gap-4'>
                    <Text
                      title='Unlock the power of personalized insights and informed decisions with AIIDPRO.'
                      kind='content'
                      classes='!text-white-70'
                    />
                    <Text
                      title={`Step into a realm where artificial intelligence transforms complexity into clarity. It's your strategic ally in navigating through the intricacies of decision-making.`}
                      kind='content'
                      classes='!text-white-70'
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Page>
  );
}

export default ForgetPassword;
