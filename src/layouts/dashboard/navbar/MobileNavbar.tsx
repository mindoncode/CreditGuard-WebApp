import { Box, Divider } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { IconButton, Image, LinkButton } from '../../../components';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';
import { NAV_MENU } from '../../../utils/config';

const LeftSidebarPropTypes = {
  onClose: PropTypes.func.isRequired,
};
type Props = InferProps<typeof LeftSidebarPropTypes> | AnyObject;

function MobileNavbar({ onClose }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const handleAIAdvisor = () => {
    navigate(PATH_DASHBOARD.general.advisor);
  };

  return (
    <Box
      className={`flex flex-col md:hidden px-4 absolute top-0 left-0 bg-gray-900 h-screen w-[340px] `}
    >
      <Box className='flex flex-row justify-between items-center h-[88px]'>
        <Image classes='h-5' source={IMAGES.logo} />
        <IconButton
          icon={ICONS.close}
          classes='p-1.5'
          onAction={() => onClose()}
        />
      </Box>
      <Divider className='!border-[#FFFFFF1A]' />
      <Box className='flex-1 flex flex-col justify-between py-8'>
        <Box className='flex flex-col gap-4'>
          {NAV_MENU.slice(0, -1).map((item) => (
            <LinkButton
              key={item.link}
              {...item}
              active={location.pathname.includes(item.link)}
            />
          ))}
        </Box>
        <IconButton
          classes={`!bg-gray-850 !px-5 !text-white gap-3 h-12 ${location.pathname.includes('dashboard/advisor') ? '!text-black !bg-white' : '!bg-gray-850 !text-white hover:!bg-gray-800'}`}
          icon={IMAGES.logoShort}
          title='AI Advisor'
          titleClasses={`${location.pathname.includes('dashboard/advisor') ? '!text-gray-800' : '!text-[#BABABA]'}`}
          iconClasses='w-8 h-8'
          onAction={() => handleAIAdvisor()}
        />
      </Box>
    </Box>
  );
}

export default MobileNavbar;
