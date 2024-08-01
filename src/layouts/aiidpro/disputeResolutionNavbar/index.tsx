import { Drawer } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { AnyObject } from '../../../types';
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

function AIIDProDisputeResolutionNavbar({
  isOpenSidebar,
  onCloseSidebar,
}: DashboardNavbarTypes) {
  const { pathname } = useLocation();

  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    if (isOpenSidebar) {
      onCloseSidebar();
    }
  }, [pathname]);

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
    if (width >= 1455) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);
  return (
    <RootStyle
      sx={{
        width: 'auto',
      }}
    >
      {!fullScreen && (
        <Drawer
          open={isOpenSidebar}
          onClose={onCloseSidebar}
          anchor='top'
          PaperProps={{ sx: { width: '100%' } }}
          hideBackdrop
        >
          <MobileNavbar onClose={onCloseSidebar} />
        </Drawer>
      )}
    </RootStyle>
  );
}

AIIDProDisputeResolutionNavbar.propTypes = DashboardNavbarPropTypes;

export default AIIDProDisputeResolutionNavbar;
