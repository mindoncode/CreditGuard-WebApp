import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { createRef, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { CommonButton, Image, Text } from '../../../../components';
import InsightCard from '../../../../components/InsightCard';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { AnyObject } from '../../../../types';
import { ICONS } from '../../../../utils';
import {
  FinancialEmpowermentInsights,
  FinancialEmpowermentInsightsTypes,
  InsightsPrompts,
} from '../../../../utils/data';
import AdvisorNoPlan from './AdvisorNoPlan';

const AdvisorFcraEmpowermentPropTypes = {
  enable: PropTypes.bool.isRequired,
  onOpenSidebar: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
};
type Props = InferProps<typeof AdvisorFcraEmpowermentPropTypes> | AnyObject;

function AdvisorFcraEmpowerment(props: Props) {
  const { enable, onOpenSidebar, onAction } = props;
  const navigate = useNavigate();

  const scrollRefs = useRef([]);
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);
  scrollRefs.current = [...Array(InsightsPrompts.length).keys()].map(
    (_, i) => scrollRefs.current[i] ?? createRef(),
  );

  const handleInsight = (index: number) => {
    // @ts-ignore
    scrollRefs.current[index].current.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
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

  if (!enable)
    return (
      <AdvisorNoPlan
        title='FCRA Empowerment Insights'
        onOpenSidebar={onOpenSidebar}
      />
    );

  return (
    <Box className='flex flex-col w-full md:!px-6 md:!pt-12 gap-12 promptScrollbar overflow-auto'>
      <Box className='flex flex-col gap-6 '>
        <Box className='flex flex-row gap-4 md:hidden !mb-8'>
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
        <Box
          className='flex flex-row gap-2 h-6 w-[130px] rounded-3xl cursor-pointer items-center'
          onClick={() => navigate(-1)}
        >
          <Image source={ICONS.leftArrowSmallIcon} classes='w-6 h-6' />
          <Text
            title='All categories'
            kind='content'
            classes='!text-gray-500 '
          />
        </Box>
        <Box className='flex flex-col gap-4'>
          <Text
            title='FCRA Empowerment Insights'
            classes='!text-[24px] md:!text-[32px] !font-semibold !leading-[35px] md:!leading-[44px] !tracking-[0.03px] !leading-[44.8px] !mt-[1px]'
          />
          <Box className='flex flex-wrap gap-2'>
            {FinancialEmpowermentInsightsTypes.map((type, index) => (
              <Box key={`${`key${index}`}`}>
                <CommonButton
                  key={`${`key${index}`}`}
                  kind='grayHoverBlack'
                  title={type}
                  classes='!px-6 !py-[14px] !rounded-3xl !text-[#575757]'
                  onAction={() => handleInsight(index)}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      {FinancialEmpowermentInsights.map((prompt, index) => (
        <Box
          className='flex flex-col gap-6 w-full'
          ref={scrollRefs.current[index]}
          key={`${`key${index}`}`}
        >
          <Text
            title={prompt.title}
            kind='subtitle1'
            classes='!font-semibold !leading-[33.6px] !tracking-[0.02px] '
          />
          {fullScreen ? (
            <Box className='flex !w-full !overflow-auto myInsightBar'>
              <Box className='grid grid-cols-1 md:grid-cols-4 gap-4 md:!min-w-[949px]'>
                {prompt.data.map((data, hindex) => (
                  <InsightCard
                    key={`${`key${hindex}`}`}
                    title={data}
                    onAction={(val) => {
                      onAction(val);
                    }}
                  />
                ))}
              </Box>
            </Box>
          ) : (
            <Box className='flex !w-full !overflow-auto myInsightBar'>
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
                {prompt.data.map((data, hindex) => (
                  <SwiperSlide key={`${`key${hindex}`}`} className='!w-max'>
                    <InsightCard
                      title={data}
                      onAction={(val) => {
                        onAction(val);
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
}

export default AdvisorFcraEmpowerment;
