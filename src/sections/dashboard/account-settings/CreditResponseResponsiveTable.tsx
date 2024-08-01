import { Box, Divider } from '@mui/material';
import React from 'react';

import { CommonButton, Image, Text } from '../../../components';
import { ICONS } from '../../../utils';

function CreditResponseResponsiveTable({
  creditResponses,
  handleViewResponse,
}: any) {
  return (
    <Box className='flex flex-col gap-2'>
      <Box className='w-full flex items-center bg-white px-4 py-[4.5px] h-[45px] rounded-2xl'>
        <Text classes='!font-medium !text-black' kind='content' title='Title' />
      </Box>
      <Box className='flex flex-col pl-2'>
        {creditResponses.map((item: any) => (
          <Box className='flex flex-col w-full gap-[20px]' key={item.id}>
            <Box className='flex flex-col'>
              <Box className='flex flex-row gap-2  px-2 items-center h-12'>
                <Image source={ICONS.envelope} classes='w-6 h-6' />
                <Text
                  title={item.title}
                  kind='content'
                  classes='!text-gray-800 !font-medium !overflow-hidden whitespace-nowrap text-ellipsis'
                />
              </Box>
              <Box className='flex flex-row mb-3'>
                <Box className='flex flex-col gap-4 w-full  px-2 '>
                  <Text title={item.bureau} classes='!text-gray-800 !text-xs' />
                </Box>
                <Box className='flex flex-col gap-4 w-full  px-2 '>
                  <Text title={item.date} classes='!text-gray-800 !text-xs' />
                </Box>
              </Box>
              <Box className='flex ml-2'>
                <CommonButton
                  suffix={ICONS.viewfileEye}
                  title='View Response'
                  suffixClassesClasses='!w-4 !h-4'
                  kind=''
                  classes='!text-sm !bg-gray-100 !text-gray-90070 !flex !flex-row !gap-2'
                  onAction={handleViewResponse}
                />
              </Box>
            </Box>
            {creditResponses.length !== item.id && <Divider />}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default CreditResponseResponsiveTable;
