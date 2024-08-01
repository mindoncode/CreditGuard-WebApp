import { Box, Card, Grid } from '@mui/material';
import React from 'react';

import { IMAGES } from '../utils';
import Image from './Image';
import SemiCircleChart from './SemiCircleChart';
import Text from './Text';

function CreditScoreDetails(props: any) {
  const { val, remarks, summary, updatedDate } = props;

  return (
    <Box className='flex flex-col gap-8 w-full h-full '>
      <Box className=''>
        <Text title={`Updated ${updatedDate}`} kind='content' classes='' />
      </Box>
      <Grid className='md:pr-[46px] ' container spacing={8}>
        <Grid item lg={7} sm={12} className='!w-full'>
          <Box className=' bg-gray-50 !p-2 !h-full rounded-md '>
            {summary.map((item: any, index: number) => (
              <Box
                key={item.id}
                className={`flex flex-row w-full justify-between px-[16px] py-[14px] rounded-lg ${index % 2 === 1 && 'bg-[#EEEEEE]'}`}
              >
                <Box className='md:w-[70%] w-[30%]'>
                  <Text
                    title={item.option}
                    kind='comment'
                    classes='!font-semibold'
                  />
                </Box>
                <Box className='md:w-[30%] w-1/2'>
                  <Text title={item.data} />
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>
        <Grid item lg={5} sm={12} className='!w-full'>
          <Card
            variant='outlined'
            className='!rounded-3xl flex flex-col relative !border-none !bg-gray-50 md:w-full'
          >
            <Box className='flex flex-1 justify-center flex-col items-center relative mt-2'>
              <SemiCircleChart val={val} remarks={remarks} delay={false} />
              <Image classes={`absolute w-[175px] `} source={IMAGES.dots} />
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default CreditScoreDetails;
