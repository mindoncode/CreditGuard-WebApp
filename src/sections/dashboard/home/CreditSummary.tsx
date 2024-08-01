import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import {
  CardWithContainer,
  CreditSummaryCard,
  Text,
} from '../../../components';
import { AnimPopup } from '../../../components/animate';
import { PATH_DASHBOARD } from '../../../routes/paths';

function CreditSummary({ data }: any) {
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);
  const navigate = useNavigate();

  const swipeWidth = () => {
    return window.innerWidth - 32;
  };

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (width >= 1420) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);

  const handleAIResolution = () => {
    navigate(PATH_DASHBOARD.general.aiResolution);
  };

  return (
    <CardWithContainer classes='gap-8 -mt-4' aos>
      <Text kind='subtitle' title='Credit Summary' reduce='0' />
      {fullScreen ? (
        <Box className='flex flex-row justify-between overflow-auto gap-6'>
          {data.map((item: any, index: any) => (
            <AnimPopup
              key={item.id}
              width={240}
              height={240}
              delay={index * 0.5}
              duration={0.5}
            >
              <CreditSummaryCard
                {...item}
                onAction={() => {
                  handleAIResolution();
                }}
              />
            </AnimPopup>
          ))}
        </Box>
      ) : (
        <Box className='!w-full' sx={{ width: swipeWidth() }}>
          <Swiper
            slidesPerView='auto'
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination]}
            autoplay
            className='flex flex-col lg:hidden !mx-0'
          >
            {data.map((item: any) => (
              <SwiperSlide key={item.id} className='!w-max'>
                <CreditSummaryCard
                  {...item}
                  onAction={() => {
                    handleAIResolution();
                  }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      )}
    </CardWithContainer>
  );
}

export default CreditSummary;
