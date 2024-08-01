import { AppBar, Box, Divider, Stack, Toolbar } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes, { InferProps } from 'prop-types';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { IconButton, LinkButton } from '../../../components';
import Logo from '../../../components/Logo';
import useResponsive from '../../../hooks/useResponsive';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';
import { HEADER, NAV_MENU } from '../../../utils/config';
import AccountPopover from './AccountPopover';
import NotificationsPopover from './NotificationsPopover';

const RootStyle = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.grey[900],
  height: HEADER.MOBILE_HEIGHT,
  zIndex: theme.zIndex.appBar + 1,
  boxShadow: 'none',
  transition: theme.transitions.create(['width', 'height'], {
    duration: theme.transitions.duration.shorter,
  }),
  [theme.breakpoints.up('lg')]: {
    zIndex: theme.zIndex.drawer + 1,
    height: HEADER.DESKTOP_HEIGHT,
  },
}));

const DashboardHeaderPropTypes = {
  onOpenSidebar: PropTypes.func,
};

type DashboardHeaderTypes =
  | InferProps<typeof DashboardHeaderPropTypes>
  | AnyObject;

function DashboardHeader({ onOpenSidebar }: DashboardHeaderTypes) {
  const location = useLocation();
  const isDesktop = useResponsive('up', 'lg');
  const navigate = useNavigate();

  const handleAIAdvisor = () => {
    navigate(PATH_DASHBOARD.general.advisor);
  };

  return (
    <RootStyle className='px:0 md:px-10 border-b border-white-10'>
      <Toolbar
        sx={{
          minHeight: '100% !important',
          px: { lg: 0, xs: 0 },
        }}
        className='!max-w-[1360px] mx-auto w-full flex flex-row justify-between !px-4 md:!px-0'
      >
        {!isDesktop && (
          <IconButton
            icon={ICONS.menu}
            classes='flex md:hidden bg-red-500 w-[58px] h-[58px]'
            onAction={onOpenSidebar}
          />
        )}

        <Box className='hidden md:flex justify-center mt-0.5'>
          <Logo link={PATH_DASHBOARD.root} mode='dark' />
        </Box>

        {isDesktop && (
          <Box className='hidden md:flex flex-row items-center gap-4'>
            {NAV_MENU.slice(0, -1).map((navItem) => (
              <LinkButton
                key={navItem.link}
                {...navItem}
                active={location.pathname.includes(navItem.link)}
              />
            ))}
          </Box>
        )}

        <Box className='flex flex-row items-center gap-6 md:gap-4'>
          <IconButton
            classes={`hidden md:flex   !px-6  gap-2.5 h-12 ${location.pathname.includes('dashboard/advisor') ? '!text-black !bg-white' : '!bg-gray-850 !text-white hover:!bg-gray-800'}`}
            icon={IMAGES.logoShort}
            title='AI Advisor'
            iconClasses='w-8 h-8'
            titleClasses={`${location.pathname.includes('dashboard/advisor') ? '!text-gray-800' : '!text-[#BABABA]'}`}
            onAction={() => handleAIAdvisor()}
          />

          {isDesktop && (
            <Divider orientation='vertical' variant='middle' flexItem />
          )}
          <Stack direction='row' alignItems='center' className='gap-6'>
            <NotificationsPopover />
            <AccountPopover />
          </Stack>
        </Box>
      </Toolbar>
    </RootStyle>
  );
}

DashboardHeader.propTypes = DashboardHeaderPropTypes;

export default DashboardHeader;
