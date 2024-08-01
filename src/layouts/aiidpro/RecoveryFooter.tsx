import { Box } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

import { IconButton, Image, Text } from '../../components';
import CommonButtonBase from '../../components/CommonButtonBase';
import { ICONS, IMAGES } from '../../utils';

function RecoveryFooter({ fullScreen }: any) {
  const RecoveryCompanyInfos = [
    {
      id: 1,
      title: 'About Us',
      link: '#',
    },
    {
      id: 2,
      title: 'FAQs',
      link: '#',
    },
    {
      id: 3,
      title: 'Privacy Policy',
      link: '#',
    },
    {
      id: 4,
      title: 'Terms and Conditions',
      link: '#',
    },
  ];
  const RecoveryNavigationItems = [
    {
      id: 1,
      title: 'How It Works',
      link: '#',
    },
    {
      id: 2,
      title: 'Stories',
      link: '#',
    },
    {
      id: 3,
      title: 'Contact Us',
      link: '#',
    },
    {
      id: 4,
      title: 'Our Plans',
      link: '#',
    },
  ];

  return (
    <Box
      className={`w-full flex !bg-gray-700 ${fullScreen ? 'h-[417px]' : 'py-14'} `}
    >
      <Box className='w-full flex justify-center items-center flex-col'>
        <Box
          className={`flex  ${fullScreen ? 'flex-row  h-[261px] items-center' : 'flex-col gap-14 justify-center items-start'}  justify-between max-w-[1400px] px-4 md:px-20 w-full`}
        >
          <Box
            className={` items-start flex flex-col gap-10 ${fullScreen ? 'h-[261px]' : ''}  justify-start w-fit`}
          >
            <Image source={IMAGES.logo} classes='w-[199.81px] h-[20.15px]' />
            <Box className='flex flex-row justify-between gap-[14px]'>
              <IconButton
                icon={ICONS.fInstagram}
                iconClasses='w-[20px] h-[19px]'
                classes='w-10 h-10  border border-[#494C5A] rounded-lg hover:!bg-red-500'
              />
              <IconButton
                icon={ICONS.capa2}
                iconClasses='w-[12px] h-[20px]'
                classes='w-10 h-10  border border-[#494C5A] rounded-lg hover:!bg-red-500'
              />
              <IconButton
                icon={ICONS.twitterLogo}
                iconClasses='w-[18px] h-[17px]'
                classes='w-10 h-10  border border-[#494C5A] rounded-lg hover:!bg-red-500'
              />
              <IconButton
                icon={ICONS.youtube}
                iconClasses='w-[23px] h-[16px]'
                classes='w-10 h-10  border border-[#494C5A] rounded-lg hover:!bg-red-500'
              />
            </Box>
            {fullScreen && (
              <Text
                title='© 2024 AIIDPRO'
                classes='flex !text-xs !text-[#9A9BA3]'
              />
            )}
          </Box>
          <Box
            className={`flex ${fullScreen ? 'flex-row gap-[104px]' : 'flex-col gap-14'}   w-fit justify-start items-start h-fit`}
          >
            <Box className='flex gap-8 flex-col'>
              <Text title='Company Info' kind='caption' classes='!text-white' />
              <Box className='flex flex-col gap-4'>
                {RecoveryCompanyInfos.map((item) => (
                  <Link to={item.link} key={item.id}>
                    <Text
                      title={item.title}
                      kind='content'
                      classes='!text-white-70'
                    />
                  </Link>
                ))}
              </Box>
            </Box>
            <Box className='flex gap-8 flex-col w-[175px]'>
              <Text title='Navigation' kind='caption' classes='!text-white' />
              <Box className='flex flex-col gap-4'>
                {RecoveryNavigationItems.map((item) => (
                  <Link to={item.link} key={item.id}>
                    <Text
                      title={item.title}
                      kind='content'
                      classes='!text-white-70'
                    />
                  </Link>
                ))}
              </Box>
            </Box>
            <Box className='flex flex-col gap-8'>
              <CommonButtonBase
                title='Begin Recovery'
                kind='red'
                classes='!text-base h-14 !w-[208px]'
                onAction={() => {}}
              />
            </Box>
            {!fullScreen && (
              <Text
                title='© 2024 AIIDPRO'
                classes='flex !text-xs !text-[#9A9BA3]'
              />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default RecoveryFooter;
