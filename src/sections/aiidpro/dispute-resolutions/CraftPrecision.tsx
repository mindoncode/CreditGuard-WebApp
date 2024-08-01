import { Box, Divider } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { CraftPrecisions } from '../../../utils/data';

const CraftPrecisionPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof CraftPrecisionPropTypes> | AnyObject;

function CraftPrecision(props: Props) {
  const { fullScreen } = props;
  const [selectedItem, setSelectedItem] = useState(0);
  const [data] = useState(CraftPrecisions);

  return (
    <Box className='items-center rounded-[36px] !bg-gray-700 flex flex-col gap-[54px] px-4 py-20 md:gap-20 md:px-20 md:py-[140px] relative w-full'>
      <Box
        className={`flex flex-col gap-4 justify-center items-center ${fullScreen ? 'w-[588px]' : ''} `}
      >
        <Box className='flex flex-col gap-2 justify-center items-center'>
          <Box data-aos='fade-up'>
            <Text
              title='Step-by-Step'
              kind='subtitle4'
              classes='!text-green-100 !text-center'
            />
          </Box>
          <Box data-aos='fade-up' data-aos-delay={1000}>
            <Text
              title='Craft Precision Disputes with Ease'
              kind='lgTitle'
              classes='!text-center !text-white'
            />
          </Box>
        </Box>
        <Box className=' justify-center' data-aos='fade-up'>
          <Text
            title='AIIDPRO revolutionizes the way you address credit inaccuracies, offering a seamless path to creating attorney-grade dispute letters and navigating the submission process professionally:'
            kind='comment'
            classes='!text-white-70 !text-center'
          />
        </Box>
      </Box>
      <Box
        className={`flex ${fullScreen ? 'flex-row' : 'flex-col'} justify-between w-full`}
      >
        <Box
          className={`flex flex-col ${fullScreen ? 'w-[514px]' : ' w-full'}  gap-8`}
        >
          {data.map((item, index) => (
            <Box
              key={item.id}
              className='flex flex-col gap-8'
              data-aos='fade-up'
            >
              <Box
                className={`flex flex-row justify-between items-center cursor-pointer gap-4 md:gap-0 order-${2 * index}`}
                onClick={() => setSelectedItem(index)}
              >
                <Text
                  title={item.title}
                  classes={`${selectedItem === index ? '!text-white !font-semibold' : '!text-[#9A9BA3]'} !text-2xl transition-all`}
                />
                <Text
                  title={item.id}
                  classes={` ${selectedItem === index ? '!text-green-100' : '!text-[#4A4C5B]'} !text-[28px] !leading-[36.4px]  transition-all `}
                />
              </Box>
              {selectedItem === index && (
                <Box
                  className={` flex-col gap-10 w-full ${fullScreen ? 'hidden' : 'flex'} transition-all`}
                >
                  <Image
                    source={item.icon}
                    classes='rounded-xl w-full h-[260px]'
                  />
                  <Text
                    title={item.content}
                    kind='caption1'
                    classes='!text-[#D7D7DA]'
                  />
                </Box>
              )}
              <Divider className={`order-${2 * index + 1}`} />
            </Box>
          ))}
        </Box>
        <Box
          className={` flex-col gap-10 w-[601px] ${fullScreen ? 'flex' : 'hidden'}`}
        >
          <Image
            source={data.find((_item, index) => index === selectedItem)?.icon}
            classes='rounded-xl w-full h-[360px]'
          />
          <Box className='flex w-full' data-aos='fade-up'>
            <Text
              title={
                data.find((_item, index) => index === selectedItem)?.content
              }
              kind='caption1'
              classes='!text-[#D7D7DA]'
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default CraftPrecision;
