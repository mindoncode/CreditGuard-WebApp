import 'aos/dist/aos.css';

import { Box } from '@mui/material';
import AOS from 'aos';
import React, { useEffect, useState } from 'react';

import ClearCredit from './ClearCredit';
import FAQ from './FAQ';
import IdentityTypes from './IdentityTypes';
import IntegratingFTC from './IntegratingFTC';
import ReclaimIdentity from './ReclaimIdentity';
import Safeguard from './Safeguard';
import StartRecovery from './StartRecovery';
import TailoredRecovery from './TailoredRecovery';
import VisualGuide from './VisualGuide';

function TheftRecovery() {
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    const handleScroll = () => {
      const position = window.scrollY;
      setScrollPosition(position);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('load', AOS.refresh);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    AOS.init();
    AOS.refresh();
    if (width >= 1390) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, [scrollPosition]);

  return (
    <Box className='flex flex-col w-full items-center'>
      <ReclaimIdentity fullScreen={fullScreen} />
      <IdentityTypes fullScreen={fullScreen} />
      <TailoredRecovery fullScreen={fullScreen} />
      <VisualGuide fullScreen={fullScreen} />
      <IntegratingFTC fullScreen={fullScreen} />
      <ClearCredit fullScreen={fullScreen} />
      <Safeguard fullScreen={fullScreen} />
      <FAQ fullScreen={fullScreen} />
      <StartRecovery fullScreen={fullScreen} />
    </Box>
  );
}

export default TheftRecovery;
