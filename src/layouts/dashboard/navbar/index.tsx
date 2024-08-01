import { Box, Drawer, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import Logo from '../../../components/Logo';
import useResponsive from '../../../hooks/useResponsive';
import { AnyObject } from '../../../types';
import { NAVBAR } from '../../../utils/config';
import MobileNavbar from './MobileNavbar';

const RootStyle = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('lg')]: {
    flexShrink: 0,
    transition: theme.transitions.create('width', {
      duration: theme.transitions.duration.shorter,
    }),
  },
}));

const DashboardNavbarPropTypes = {
  isOpenSidebar: PropTypes.bool,
  onCloseSidebar: PropTypes.func,
};

type DashboardNavbarTypes =
  | InferProps<typeof DashboardNavbarPropTypes>
  | AnyObject;

function DashboardNavbar({
  isOpenSidebar,
  onCloseSidebar,
}: DashboardNavbarTypes) {
  const { pathname } = useLocation();

  const isDesktop = useResponsive('up', 'lg');

  useEffect(() => {
    if (isOpenSidebar) {
      onCloseSidebar();
    }
  }, [pathname]);

  return (
    <RootStyle
      sx={{
        width: NAVBAR.DASHBOARD_WIDTH,
      }}
    >
      {!isDesktop && (
        <Drawer
          open={isOpenSidebar}
          onClose={onCloseSidebar}
          PaperProps={{ sx: { width: NAVBAR.DASHBOARD_WIDTH } }}
          hideBackdrop
        >
          <Box
            sx={{
              height: 1,
              '& .simplebar-content': {
                height: 1,
                display: 'flex',
                flexDirection: 'column',
              },
            }}
          >
            <Stack
              spacing={3}
              sx={{
                pt: 3,
                pb: 2,
                px: 2.5,
                flexShrink: 0,
              }}
            >
              <Stack
                direction='row'
                alignItems='center'
                justifyContent='space-between'
              >
                <Logo />
              </Stack>
            </Stack>
            <Box sx={{ mt: 2 }}>
              <MobileNavbar onClose={onCloseSidebar} />
            </Box>
            <Box sx={{ flexGrow: 1 }} />
          </Box>
        </Drawer>
      )}
    </RootStyle>
  );
}

DashboardNavbar.propTypes = DashboardNavbarPropTypes;

export default DashboardNavbar;
