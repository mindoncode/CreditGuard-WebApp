import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { AIIDPROHEADER } from '../../utils/config';
import DisputeResolutionFooter from './DisputeResolutionFooter';
import AIIDProDisputeResolutionNavbar from './disputeResolutionNavbar';
import AIIDProDisputeResolutionHeader from './header/AIIDProDisputeResolutionHeader';
import AIIDProRecoveryHeader from './header/AIIDProRecoveryHeader';
import AIIDProRecoveryNavbar from './navbar';
import RecoveryFooter from './RecoveryFooter';

const MainStyle = styled('main')(({ theme }) => ({
  flexGrow: 1,
  paddingTop: AIIDPROHEADER.HEIGHT,
  [theme.breakpoints.up('lg')]: {
    paddingTop: AIIDPROHEADER.HEIGHT,
  },
}));

function AIIDProLayout() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [isRecovery, setIsRecovery] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (location.pathname.includes('theft-recovery')) {
      setIsRecovery(true);
    } else {
      setIsRecovery(false);
    }
  }, [location]);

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
    if (width >= 1390) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);

  return (
    <Box className=''>
      {isRecovery ? (
        <AIIDProRecoveryHeader onOpenSidebar={() => setOpen(true)} />
      ) : (
        <AIIDProDisputeResolutionHeader onOpenSidebar={() => setOpen(true)} />
      )}
      {isRecovery ? (
        <AIIDProRecoveryNavbar
          isOpenSidebar={open}
          onCloseSidebar={() => setOpen(false)}
        />
      ) : (
        <AIIDProDisputeResolutionNavbar
          isOpenSidebar={open}
          onCloseSidebar={() => setOpen(false)}
        />
      )}
      <MainStyle>
        <Box className='flex flex-col w-full !h-[calc(100vh-80px)]'>
          <Box className='flex items-center !bg-white flex-col flex-nowrap gap-0 w-full h-min justify-start overflow-visible p-0 relative'>
            <Outlet />
            {isRecovery ? (
              <RecoveryFooter fullScreen={fullScreen} />
            ) : (
              <DisputeResolutionFooter fullScreen={fullScreen} />
            )}
          </Box>
        </Box>
      </MainStyle>
    </Box>
  );
}

export default AIIDProLayout;
