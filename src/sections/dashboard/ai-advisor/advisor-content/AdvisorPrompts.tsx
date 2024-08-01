import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { CommonButton } from '../../../../components';
import CardPopularPrompt from '../../../../components/CardPopularPrompt';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { AnyObject } from '../../../../types';
import { ICONS } from '../../../../utils';
import { AllPopularPromptCategoryDatas } from '../../../../utils/data';

const AdvisorPromptsPropTypes = {
  onOpenSidebar: PropTypes.func.isRequired,
};
type Props = InferProps<typeof AdvisorPromptsPropTypes> | AnyObject;

function AdvisorPrompts(props: Props) {
  const navigate = useNavigate();
  const { onOpenSidebar } = props;
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);
  const handlePopularPrompt = (link: string) => {
    navigate(link);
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
  return (
    <Box className='flex flex-col w-full md:!px-6 md:!pt-12 gap-[58px]'>
      <Box className='flex flex-col gap-6 flex-1'>
        <Box className='flex flex-row gap-4 md:hidden'>
          <CommonButton
            title='Chat History'
            classes='!text-[#575757]'
            icon={ICONS.leftArrowSmallIcon}
            iconClasses='w-4 h-4 mr-2'
            kind='gray'
            onAction={onOpenSidebar}
          />
          <CommonButton
            title='New Chat'
            icon={ICONS.chatEditBlack}
            iconClasses='w-4 h-4 mr-2'
            kind='gray'
            onAction={() => navigate(PATH_DASHBOARD.general.advisor)}
          />
        </Box>
        {fullScreen ? (
          <Box className='!w-full !overflow-auto'>
            <Box className='!w-full md:!w-[966px] justify-between grid grid-cols-1 md:grid-cols-3 gap-4 overflow-auto'>
              {AllPopularPromptCategoryDatas.map((item) => (
                <Box key={item.id} className=''>
                  <CardPopularPrompt
                    title={item.title}
                    icon={item.icon}
                    width={313}
                    buttonName={item.buttonName}
                    onAction={() => handlePopularPrompt(item.link)}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        ) : (
          <Box className='!w-full !overflow-auto myInsightBar'>
            <Swiper
              slidesPerView='auto'
              spaceBetween={16}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination]}
              autoplay
              className='flex flex-col lg:hidden !mx-0'
            >
              {AllPopularPromptCategoryDatas.map((item) => (
                <SwiperSlide key={item.id} className='!max-w-[311px]'>
                  <Box className=''>
                    <CardPopularPrompt
                      title={item.title}
                      icon={item.icon}
                      width={313}
                      buttonName={item.buttonName}
                      onAction={() => handlePopularPrompt(item.link)}
                    />
                  </Box>
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default AdvisorPrompts;
