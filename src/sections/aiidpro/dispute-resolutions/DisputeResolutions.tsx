import 'aos/dist/aos.css';

import { Box } from '@mui/material';
import AOS from 'aos';
import React, { useEffect, useState } from 'react';

import AdvancingCredit from './AdvancingCredit';
import CraftPrecision from './CraftPrecision';
import FAQ from './FAQ';
import NavigateDisputes from './NavigateDisputes';
import RealResults from './RealResults';
import SelfCredit from './SelfCredit';

function DisputeResolutions() {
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
      <AdvancingCredit fullScreen={fullScreen} />
      <NavigateDisputes fullScreen={fullScreen} />
      <SelfCredit fullScreen={fullScreen} />
      <CraftPrecision fullScreen={fullScreen} />
      <RealResults />
      <FAQ fullScreen={fullScreen} />
    </Box>
  );
}

export default DisputeResolutions;
