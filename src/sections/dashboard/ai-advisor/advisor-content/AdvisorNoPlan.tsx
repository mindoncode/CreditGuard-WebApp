import 'swiper/css';
import 'swiper/css/pagination';

import { Box, Button } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../../components';
import { ENVIRONMENT } from '../../../../config';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { AnyObject } from '../../../../types';
import { ICONS, IMAGES } from '../../../../utils';
import { updateStripePlan } from '../../../../utils/stripe';

const AdvisorNoPlanPropTypes = {
  title: PropTypes.string.isRequired,
  onOpenSidebar: PropTypes.func.isRequired,
};
type Props = InferProps<typeof AdvisorNoPlanPropTypes> | AnyObject;

function AdvisorNoPlan(props: Props) {
  const { title, onOpenSidebar } = props;
  const navigate = useNavigate();

  const handleUpdatePlan = async () => {
    await updateStripePlan(
      `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.advisorOrigin}`,
    );
  };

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
          <Text title={title} kind='title1' />
        </Box>
      </Box>
      <Box className='flex flex-col'>
        <CardWithContainer
          bg='dark'
          classes=' justify-between   !gap-0 !px-8 md:px-8'
        >
          <Box className='flex items-center justify-center !mb-[100px] relative'>
            <Image
              source={IMAGES.fcraBg}
              classes='absolute w-full -top-6 left-0 z-[-1]'
            />
            <Image source={ICONS.lockLogoIcon} classes='w-[58px] h-[58px]' />
          </Box>
          <Box className='flex flex-col !mb-8'>
            <Box className='flex flex-col mx-auto xl:mx-[194px] !justify-center !text-center gap-4'>
              <Text
                title='Unfortunately the prompts in this category are not available for your plan.'
                kind='subtitle'
                classes='!text-white  !tracking-[0.02px]'
              />
              <Text
                title='To access prompt data, upgrade your plan.'
                kind='content'
                classes='!text-[#B8B8B8]'
              />
            </Box>
          </Box>
          <Button
            className='rounded-2xl w-full h-[56px] flex max-w items-center justify-center text-sm !py-4 !text-white !bg-red-500 hover:!bg-red-600'
            onClick={() => {
              handleUpdatePlan();
            }}
          >
            Upgrade Now
          </Button>
        </CardWithContainer>
      </Box>
    </Box>
  );
}

export default AdvisorNoPlan;
