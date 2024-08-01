import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import {
  CommonModal,
  CreditScoreDetails,
  IconButton,
  Text,
} from '../../../components';
import CardWithChart from '../../../components/CardWithChart';
import CardWithContainer from '../../../components/CardWithContainer';
import { ENVIRONMENT } from '../../../config';
import useResponsive from '../../../hooks/useResponsive';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';
import { endStripeTrialPlan } from '../../../utils/stripe';

const CreditScoresPropTypes = {
  isOnTrial: PropTypes.bool.isRequired,
  scores: PropTypes.oneOfType([PropTypes.object]),
  lastUpdated: PropTypes.string,
  summary: PropTypes.oneOfType([PropTypes.object]),
};

type Props = InferProps<typeof CreditScoresPropTypes> | AnyObject;

function CreditScores({ isOnTrial, lastUpdated, scores, summary }: Props) {
  const [modal, setModalData] = useState<AnyObject | null>(null);
  const isDesktop = useResponsive('up', 'lg');
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);
  const swipeWidth = () => {
    return window.innerWidth - 32;
  };

  const navigate = useNavigate();

  const handleDetails = async (bureau: number) => {
    if (!isOnTrial) {
      await endStripeTrialPlan(
        `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.home}`,
      );
    } else {
      const bureaus = [
        { name: 'TransUnion', key: 'transUnion' },
        { name: 'Experian', key: 'experian' },
        { name: 'Equifax', key: 'equifax' },
      ];

      const bureauSelected = bureaus[bureau];
      setModalData({
        score: scores[bureauSelected.key].score,
        remarks: scores[bureauSelected.key].lenderRank,
        title: bureauSelected.name,
        summary: summary.map((_data: any) => ({
          ..._data,
          data: _data.data[bureauSelected.key],
        })),
      });
    }
  };

  const handleClose = () => {
    setModalData(null);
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

  // TODO: to be fixed later
  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <CardWithContainer classes='gap-4 md:gap-6' aos={!isDesktop}>
      <Box className='flex flex-row justify-between items-end'>
        <Text
          kind='subtitle'
          title='Credit Scores'
          classes='pb-[1px]'
          reduce='0'
        />
        <Box className='hidden md:flex flex-row gap-4'>
          <IconButton
            icon={ICONS.eye}
            title='View Latest Report'
            classes='gap-[9px] bg-gray-50 hover:bg-gray-100 px-4 h-12'
            iconClasses='w-4 h-4 p-0.5'
            reduce='sm'
            onAction={() => {
              navigate(PATH_DASHBOARD.general.reports);
            }}
          />
          <IconButton
            icon={ICONS.fresh}
            title='Refresh Report'
            classes='gap-2 bg-gray-50 hover:bg-gray-100 px-4 h-12'
            iconClasses='px-[1px]'
            reduce='sm'
            onAction={refreshPage}
          />
        </Box>
      </Box>
      {fullScreen ? (
        <Box className='!hidden lg:!flex overflow-auto flex-row w-full gap-6'>
          <Box>
            <CardWithChart
              val={scores.transUnion.score}
              remarks={scores.transUnion.lenderRank}
              index={0}
              title='TransUnion'
              updatedDate={lastUpdated}
              isOnTrial
              onAction={() => handleDetails(0)}
            />
          </Box>
          <Box>
            <CardWithChart
              val={scores.experian.score}
              remarks={scores.experian.lenderRank}
              index={1}
              title='Experian'
              updatedDate={lastUpdated}
              isOnTrial={isOnTrial}
              onAction={() => handleDetails(1)}
            />
          </Box>
          <Box>
            <CardWithChart
              val={scores.equifax.score}
              remarks={scores.equifax.lenderRank}
              index={isOnTrial ? 2 : 0}
              title='Equifax'
              updatedDate={lastUpdated}
              isOnTrial={isOnTrial}
              onAction={() => handleDetails(2)}
            />
          </Box>
        </Box>
      ) : (
        <Box className='!w-full' sx={{ width: swipeWidth() }}>
          {isOnTrial ? (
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
              <SwiperSlide className='!w-max'>
                <CardWithChart
                  val={scores.transUnion.score}
                  remarks={scores.transUnion.lenderRank}
                  title='TransUnion'
                  updatedDate={lastUpdated}
                  isOnTrial={isOnTrial}
                  onAction={() => handleDetails(0)}
                />
              </SwiperSlide>
              <SwiperSlide className='!w-max'>
                <CardWithChart
                  val={scores.experian.score}
                  remarks={scores.experian.lenderRank}
                  title='Experian'
                  updatedDate={lastUpdated}
                  isOnTrial={isOnTrial}
                  onAction={() => handleDetails(1)}
                />
              </SwiperSlide>
              <SwiperSlide className='!w-max'>
                <CardWithChart
                  val={scores.equifax.score}
                  remarks={scores.equifax.lenderRank}
                  title='Equifax'
                  updatedDate={lastUpdated}
                  isOnTrial={isOnTrial}
                  onAction={() => handleDetails(2)}
                />
              </SwiperSlide>
            </Swiper>
          ) : (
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
              <SwiperSlide className='!w-max'>
                <CardWithChart
                  val={scores.transUnion.score}
                  remarks={scores.transUnion.lenderRank}
                  title='TransUnion'
                  updatedDate={lastUpdated}
                  onAction={() => handleDetails(0)}
                />
              </SwiperSlide>
              <SwiperSlide className='!w-max'>
                <CardWithChart
                  val={scores.experian.score}
                  remarks={scores.experian.lenderRank}
                  title='Experian'
                  updatedDate={lastUpdated}
                  onAction={() => handleDetails(1)}
                />
              </SwiperSlide>
              <SwiperSlide className='!w-max'>
                <CardWithChart
                  val={scores.equifax.score}
                  remarks={scores.equifax.lenderRank}
                  title='Equifax'
                  updatedDate={lastUpdated}
                  onAction={() => handleDetails(2)}
                />
              </SwiperSlide>
            </Swiper>
          )}
        </Box>
      )}
      <Box className='flex md:hidden flex-col gap-2 md:gap-4'>
        <IconButton
          icon={ICONS.eye}
          title='View Latest Report'
          classes='gap-2.5 bg-gray-50 px-6 h-12'
          onAction={() => {}}
        />
        <IconButton
          icon={ICONS.fresh}
          title='Refresh Report'
          classes='gap-2.5 bg-gray-50 px-6 h-12'
          onAction={() => {}}
        />
      </Box>
      <CommonModal
        visible={!!modal}
        title={modal?.title}
        onClose={handleClose}
        className='md:!w-[887px] md:!h-[690px]  md:!px-8 !w-[calc(100%-30px)] !h-[calc(100%-50px)] !px-4'
      >
        <CreditScoreDetails
          val={modal?.score}
          title={modal?.title}
          remarks='Fair'
          updatedDate={lastUpdated}
          summary={modal?.summary}
          isOnTrial={isOnTrial}
          onAction={() => {}}
        />
      </CommonModal>
    </CardWithContainer>
  );
}

export default CreditScores;
