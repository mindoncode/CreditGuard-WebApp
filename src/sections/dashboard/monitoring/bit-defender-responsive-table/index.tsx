import { Box } from '@mui/material';
import React from 'react';

import { Text } from '../../../../components';
import CommonButtonBase from '../../../../components/CommonButtonBase';
import { getColor } from '../../../../utils/colors';

function BitDefenderResponsiveTable({ data }: any) {
  return (
    <Box className='flex flex-col gap-2'>
      <Box className='flex flex-row rounded-3xl !bg-white py-3 h-[45px] items-center'>
        <Box className='flex w-1/3 px-4'>
          <Text
            title='Product'
            kind='content'
            classes='!font-medium !text-gray-800'
          />
        </Box>
        <Box className='flex w-1/3 px-4'>
          <Text
            title='Devices'
            kind='content'
            classes='!font-medium !text-gray-800'
          />
        </Box>
        <Box className='flex w-1/3 px-4'>
          <Text
            title='Status'
            kind='content'
            classes='!font-medium !text-gray-800'
          />
        </Box>
      </Box>
      <Box className='flex flex-col w-full'>
        {data.map((item: any) => (
          <Box className='flex flex-col gap-[1px] w-full' key={item.id}>
            <Box className='flex flex-row w-full py-[25px] h-[70px]'>
              <Box className='flex w-1/3 px-4 items-center'>
                <Text
                  title={
                    item.product.length > 10
                      ? `${item.product.slice(0, 9)}...`
                      : item.product
                  }
                  kind='content'
                  classes='!text-gray-800'
                />
              </Box>
              <Box className='flex w-1/3 px-4 items-center'>
                <Text
                  title={item.devices}
                  kind='content'
                  classes='!text-gray-800'
                />
              </Box>
              <Box className='flex w-1/3 px-4 items-center'>
                <Box
                  sx={{
                    backgroundColor: `${getColor(item.status)}20`,
                  }}
                  className='rounded-full flex items-center gap-2.5 px-2 py-1 h-[28px]'
                >
                  <Box
                    sx={{
                      backgroundColor: getColor(item.status),
                    }}
                    className='w-2 h-2 rounded-full'
                  />
                  <Text
                    title={item.status}
                    kind='content'
                    classes='!text-gray-800'
                  />
                </Box>
              </Box>
            </Box>
            <Box className='w-full flex px-4 pb-4'>
              <CommonButtonBase
                title={item.buttonText}
                kind='dark'
                classes='!text-sm'
                onAction={item.onClick}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default BitDefenderResponsiveTable;
