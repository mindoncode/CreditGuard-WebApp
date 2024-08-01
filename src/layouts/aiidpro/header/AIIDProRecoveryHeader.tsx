import { AppBar, Box, Toolbar } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';

import AIIDProNavbarIcon from '../../../assets/icons/AIIDProNavbarIcon';
import { IconButton } from '../../../components';
import AIIDLinkButton from '../../../components/AIIDLinkButton';
import CommonButtonBase from '../../../components/CommonButtonBase';
import Logo from '../../../components/Logo';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { COLORS } from '../../../utils';
import { AIIDPROHEADER, AIIDPRORECOVERY_NAV_MENU } from '../../../utils/config';

const RootStyle = styled(AppBar)(({ theme }) => ({
  backgroundColor: COLORS.white,
  height: AIIDPROHEADER.HEIGHT,
  zIndex: theme.zIndex.appBar + 1,
  boxShadow: 'none',
  transition: theme.transitions.create(['width', 'height'], {
    duration: theme.transitions.duration.shorter,
  }),
}));

const AIIDProHeaderPropTypes = {
  onOpenSidebar: PropTypes.func,
};

type AIIDProHeaderTypes = InferProps<typeof AIIDProHeaderPropTypes> | AnyObject;

function AIIDProRecoveryHeader({ onOpenSidebar }: AIIDProHeaderTypes) {
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);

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
    <RootStyle className='px-0 border-b border-[#E0E0E0] items-center !bg-white'>
      <Box
        className={`flex flex-1 h-20 items-center flex-row justify-between ${fullScreen ? 'px-20' : 'px-8'}  w-full`}
      >
        <Toolbar
          sx={{
            minHeight: '100% !important',
            px: { lg: 0, xs: 0 },
          }}
          className='flex flex-1 h-20 items-center flex-row justify-between px-20'
        >
          <Box className='flex justify-center w-[200px] h-[21px]'>
            <Logo link={PATH_DASHBOARD.root} mode='light' />
          </Box>

          {fullScreen && (
            <Box className='hidden md:flex flex-row items-center gap-8 h-full'>
              {AIIDPRORECOVERY_NAV_MENU.map((navItem, index) => (
                <AIIDLinkButton key={`${`key${index}`}`} {...navItem} />
              ))}
            </Box>
          )}
          {fullScreen && (
            <Box className='flex flex-row items-center gap-8'>
              <CommonButtonBase
                title='Begin Recovery'
                kind='red'
                classes='!text-base !w-[184.23px] !h-14'
              />
            </Box>
          )}
          {!fullScreen && (
            <IconButton
              svg={<AIIDProNavbarIcon />}
              svgClasses='!w-[28px] !h-[28px]'
              classes='flex md:w-10 md:h-10'
              onAction={onOpenSidebar}
            />
          )}
        </Toolbar>
      </Box>
    </RootStyle>
  );
}

AIIDProRecoveryHeader.propTypes = AIIDProHeaderPropTypes;

export default AIIDProRecoveryHeader;
