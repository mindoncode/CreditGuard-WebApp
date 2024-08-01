import { Box } from '@mui/material';
import React from 'react';

import { CardWithContainer, Image, Text } from '../../../components';

function OSCard({ data, show, handleClick }: any) {
  return (
    <CardWithContainer bg='dark' classes='md:!p-8'>
      <Box className='flex flex-col gap-8'>
        <Box className='flex flex-col gap-2'>
          <Box className='flex flex-row gap-4 items-center'>
            <Image source={data.icon} classes='w-10 h-10' />
            <Text title={data.option} kind='caption' classes='!text-white' />
          </Box>
          <Text title={data.title} kind='comment' classes='!text-white-70' />
        </Box>
        <Box className='flex flex-col gap-6'>
          {data.optionItems.map((item: any, index: number) => (
            <Box className='flex flex-col gap-1' key={`${`key${index}`}`}>
              <Box
                className='flex flex-row md:items-center gap-2'
                key={`${`key${index}`}`}
              >
                <Box className='w-6 h-6 flex !items-center !justify-center'>
                  <Box className='rounded-full !bg-green-100 w-[12px] h-[12px]' />
                </Box>
                <Text
                  title={item.subTitle}
                  type='comment'
                  classes='!text-white !font-semibold'
                />
              </Box>
              {show && (
                <Text
                  title={item.subContent}
                  kind='content'
                  classes='!text-white-70'
                />
              )}
              {show && item.subContentDescription && (
                <Text
                  title={item.subContentDescription}
                  kind='content'
                  classes='!text-white-70 !mt-[15.6px]'
                />
              )}
            </Box>
          ))}
        </Box>
        <Box
          onClick={() => handleClick(data.id)}
          className='flex flex-col cursor-pointer gap-4'
        >
          <Text
            title={`${show ? 'Show Less' : 'Show More'}`}
            kind='comment'
            classes='!inline underline underline-offset-2 text-green-100 !font-semibold'
          />
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default OSCard;
