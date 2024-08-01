import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import {
  CardIdentifyRestoration,
  CardWithContainer,
  Text,
} from '../../../components';
import { AnimPopup } from '../../../components/animate';
import { AnyObject } from '../../../types';

const AdvancingCreditPropTypes = {
  data: PropTypes.array.isRequired,
};
type Props = InferProps<typeof AdvancingCreditPropTypes> | AnyObject;

function IdentityRestoration({ data }: Props) {
  const navigate = useNavigate();
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);

  const handleIdentifyRestoration = (link: string, id: number) => {
    if (id === 3) {
      navigate(link);
    } else {
      window.open(link, '_blank');
    }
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
  const swipeWidth = () => {
    return window.innerWidth - 32;
  };

  return (
    <CardWithContainer classes='gap-6 !text-white' bg='dark' aos>
      <Box className='flex flex-row justify-between items-end'>
        <Text kind='subtitle' title='Identity Restoration' />
      </Box>
      {fullScreen ? (
        <Box className='w-full gap-6 justify-between hidden md:flex flex-row overflow-auto'>
          {data.map((item: any, index: number) => (
            <Box key={item.id} className='!w-full md:!w-fit'>
              <AnimPopup
                width={300}
                height={354}
                delay={index * 0.7}
                duration={0.7}
              >
                <CardIdentifyRestoration
                  title={item.title}
                  icon={item.icon}
                  bg={item.bg}
                  description={item.description}
                  buttonName={item.buttonName}
                  onAction={() => handleIdentifyRestoration(item.link, item.id)}
                />
              </AnimPopup>
            </Box>
          ))}
        </Box>
      ) : (
        <>
          {/* <Box className='w-full gap-6 justify-between hidden sm:flex flex-row overflow-auto'> */}
          <Box className='!w-full hidden sm:flex' sx={{ width: swipeWidth() }}>
            <Swiper
              slidesPerView='auto'
              spaceBetween={30}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination]}
              autoplay
              className='flex flex-col lg:hidden !mx-0'
              loop
            >
              {data.map((item: any) => (
                <SwiperSlide className='!w-max' key={item.id}>
                  <Box className='!w-full md:!w-fit'>
                    <Box className='relative flex justify-center items-center overflow-y-hidden w-[300px] h-[354px] min-w-[300px]'>
                      <CardIdentifyRestoration
                        title={item.title}
                        icon={item.icon}
                        bg={item.bg}
                        description={item.description}
                        buttonName={item.buttonName}
                        onAction={() =>
                          handleIdentifyRestoration(item.link, item.id)
                        }
                      />
                    </Box>
                  </Box>
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
          <Box className='flex sm:hidden gap-6 flex-wrap w-full justify-between'>
            {data.map((item: any) => (
              <Box key={item.id} className='!w-full'>
                <CardIdentifyRestoration
                  title={item.title}
                  icon={item.icon}
                  bg={item.bg}
                  description={item.description}
                  buttonName={item.buttonName}
                  onAction={() => handleIdentifyRestoration(item.link, item.id)}
                />
              </Box>
            ))}
          </Box>
        </>
      )}
    </CardWithContainer>
  );
}

export default IdentityRestoration;
