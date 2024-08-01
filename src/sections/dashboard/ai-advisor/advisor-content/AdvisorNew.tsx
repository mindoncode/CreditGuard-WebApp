import 'swiper/css';
import 'swiper/css/pagination';

import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import {
  CommonButton,
  Image,
  SemiCircleChartSM,
  Text,
} from '../../../../components';
import AILoading from '../../../../components/AILoading';
import CardPopularPrompt from '../../../../components/CardPopularPrompt';
import MessageInput from '../../../../components/MessageInput';
import useAuth from '../../../../hooks/useAuth';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { AnyObject } from '../../../../types';
import { ICONS, IMAGES } from '../../../../utils';
import { PopularPromptCategoryDatas } from '../../../../utils/data';

const AdvisorNewPropTypes = {
  newChat: PropTypes.bool,
  onOpenSidebar: PropTypes.func.isRequired,
  onSendMsg: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
type Props = InferProps<typeof AdvisorNewPropTypes> | AnyObject;

function AdvisorNew(props: Props) {
  const { newChat = false, onOpenSidebar, onSendMsg, loading } = props;
  const navigate = useNavigate();
  const { userData } = useAuth();
  const ref = useRef(null);
  const [loadingComponent, onLoadingComponent] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);
  const [anim, setAnim] = useState<boolean>(false);
  const [visibleAnswer, setVisibleAnswer] = useState<boolean>(false);

  useEffect(() => {
    if (newChat) {
      setAnim((v) => !v);
      setTimeout(() => {
        if (!anim) onLoadingComponent(!loadingComponent);
      }, 1200);

      setTimeout(() => {
        if (!anim) setVisibleAnswer(true);
        else setVisibleAnswer(false);
      }, 7000);
    }
  }, [newChat]);

  const swipeWidth = () => {
    return window.innerWidth - 32;
  };

  const handleSentMsg = (msg: string) => {
    onSendMsg(msg);
  };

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
    <Box className='flex flex-col w-full  md:!px-6 md:!pt-12 gap-[58px]'>
      <AILoading visible={loading} text='Loading' />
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
      <Box className='flex flex-col gap-[58px] promptScrollbar flex-1 !w-full overflow-auto pt-5 -mt-5'>
        {anim ? (
          <Box className='flex flex-col gap-8'>
            <motion.div
              animate={{
                y: [50, -20, 10, 0],
              }}
              transition={{
                duration: 1,
                // ease: "easeIn",
                times: [0, 0.7, 0.85, 1],
              }}
            >
              <Box className='flex flex-row gap-[9px]'>
                <Box className='flex flex-col flex-1'>
                  <Box className='flex justify-end'>
                    <Text title='You' kind='comment' classes='!font-semibold' />
                  </Box>
                  <Box className='p-6 flex flex-col gap-2 !bg-gray-50 !rounded-tl-2xl !rounded-b-2xl '>
                    <Text
                      title='How does my credit score align with the national average, and what steps can improve my standing?'
                      classes='!leading-[24px] !tracking-[0.0px]'
                    />
                    <Text title='18:55' classes='!text-xs !text-[#898989] ' />
                  </Box>
                </Box>
                <Box className='flex !w-6'>
                  <Image source={ICONS.userAvatar} classes='!w-full !h-6' />
                </Box>
              </Box>
            </motion.div>
            {visibleAnswer && (
              <Box ref={ref} className='flex flex-row gap-[9px]'>
                <Box className='flex !w-6'>
                  <Image source={IMAGES.logoShort} classes='!w-full !h-6' />
                </Box>
                <motion.div
                  ref={ref}
                  animate={{
                    height: [300, 300, 450, 500],
                  }}
                  transition={{
                    duration: 10,
                    times: [0, 0.5, 0.7, 1],
                  }}
                  className='flex flex-col flex-1'
                >
                  <Box className='flex flex-col flex-1'>
                    <Text
                      title='AI Advisor'
                      kind='comment'
                      classes='!font-semibold'
                    />
                  </Box>
                  <Box className='relative p-6 flex flex-col gap-2 !bg-gray-900 !rounded-tr-2xl !rounded-b-2xl'>
                    <Box className='w-full h-24'>
                      <SemiCircleChartSM val={680} />
                    </Box>
                    <motion.div
                      ref={ref}
                      animate={{
                        y: [-100, 0],
                      }}
                      transition={{
                        duration: 1,
                        times: [0, 1],
                      }}
                    >
                      <Typography className='!text-white !leading-[24px] !tracking-[0.0px]'>
                        Hello {userData?.firstName}
                        <br />
                        <br />
                        {`You current credit score is 680. This is slightly below
                          below the national average, which typically ranges
                          from 700 to 720. To improve your score, you need to
                          take the following steps.`}
                      </Typography>
                    </motion.div>
                    <motion.div
                      ref={ref}
                      animate={{
                        opacity: [0, 1],
                      }}
                      transition={{
                        duration: 1,
                        times: [0, 1],
                        delay: 1.5,
                      }}
                    >
                      <Typography className='!text-white !leading-[24px] !tracking-[0.0px] !mt-4'>
                        Step 1:
                        <br />
                        {`This is step1 content description. This is step1 content
                          This is step1 content description. This is step1 content
                          This is step1 content description. This is step1 content
                          description.`}
                      </Typography>
                    </motion.div>
                    <motion.div
                      ref={ref}
                      animate={{
                        opacity: [0, 1],
                      }}
                      transition={{
                        duration: 1,
                        times: [0, 1],
                        delay: 3,
                      }}
                    >
                      <Typography className='!text-white !leading-[24px] !tracking-[0.0px] !mt-4'>
                        Step 2:
                        <br />
                        {`This is step2 content description. This is step2 content
                          This is step2 content description. This is step2 content
                          This is step2 content description. This is step2 content
                          description.`}
                      </Typography>
                    </motion.div>
                    <motion.div
                      ref={ref}
                      animate={{
                        opacity: [0, 1],
                      }}
                      transition={{
                        duration: 1,
                        times: [0, 1],
                        delay: 4.5,
                      }}
                    >
                      <Typography className='!text-white !leading-[24px] !tracking-[0.0px] !mt-4'>
                        Step 3:
                        <br />
                        {`This is step3 content description. This is step3 content
                          This is step3 content description. This is step3 content
                          This is step3 content description. This is step3 content
                          description.`}
                      </Typography>
                    </motion.div>
                    <Text
                      title='18:55'
                      classes='!text-xs !text-[#898989] !mt-4'
                    />
                  </Box>
                </motion.div>
              </Box>
            )}
          </Box>
        ) : (
          <>
            <Box className='flex flex-row gap-4 md:gap-8 !items-center'>
              <Image source={ICONS.aiAdvisorLogoIcon} classes='w-20 h-20' />
              <Text
                title={`Hi, ${userData?.firstName}${` ${userData?.lastName}`}! How can I help you?`}
                classes='!text-[24px] md:!text-[32px] !font-semibold md:!tracking-[0.03px] md:!leading-[44.8px] !leading-[33.6px] !tracking-[0.02px]'
              />
            </Box>
            <Box className='flex flex-col gap-6 flex-1 !w-full'>
              <Box className='flex flex-row justify-between !items-end'>
                <Text
                  title='Popular prompt categories'
                  kind='subtitle'
                  classes='!font-semibold !tracking-[0.03px] !mb-[1px]'
                />
                <Box className='hidden md:flex'>
                  <CommonButton
                    title='See all'
                    kind='gray'
                    icon={ICONS.chatSeeEye}
                    classes='!px-20'
                    iconClasses='w-4 h-4 !mr-2'
                    onAction={() => navigate(`/dashboard/advisor/all-prompts`)}
                  />
                </Box>
              </Box>
              {fullScreen ? (
                <Box className='w-full !overflow-auto'>
                  <Box className='!w-full md:!w-[966px] gap-4 justify-between hidden md:flex flex-row !overflow-auto'>
                    {PopularPromptCategoryDatas.map((item) => (
                      <Box key={item.id} className='!w-full'>
                        <CardPopularPrompt
                          title={item.title}
                          icon={item.icon}
                          buttonName={item.buttonName}
                          onAction={() => handlePopularPrompt(item.link)}
                        />
                      </Box>
                    ))}
                  </Box>
                </Box>
              ) : (
                <Box
                  className='!w-full myInsightBar'
                  sx={{ width: swipeWidth() }}
                >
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
                    {PopularPromptCategoryDatas.map((item) => (
                      <SwiperSlide key={item.id} className='!max-w-[311px] '>
                        <CardPopularPrompt
                          title={item.title}
                          icon={item.icon}
                          width={311}
                          buttonName={item.buttonName}
                          onAction={() => handlePopularPrompt(item.link)}
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </Box>
              )}
              <Box className='flex md:hidden'>
                <CommonButton
                  title='See all'
                  kind='gray'
                  icon={ICONS.chatSeeEye}
                  classes='!px-20'
                  iconClasses='w-4 h-4 !mr-2'
                  onAction={() => navigate(`/dashboard/advisor/all-prompts`)}
                />
              </Box>
            </Box>
          </>
        )}
      </Box>
      <MessageInput onSendMsg={handleSentMsg} />
    </Box>
  );
}

export default AdvisorNew;
