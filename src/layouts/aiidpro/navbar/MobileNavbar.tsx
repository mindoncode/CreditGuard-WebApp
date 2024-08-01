import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { IconButton, Image, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';
import { AIIDPRORECOVERY_NAV_MENU } from '../../../utils/config';

const LeftSidebarPropTypes = {
  onClose: PropTypes.func.isRequired,
};
type Props = InferProps<typeof LeftSidebarPropTypes> | AnyObject;

function MobileNavbar({ onClose }: Props) {
  type Anchor = 'top' | 'left' | 'bottom' | 'right';
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer =
    (anchor: Anchor, open: boolean) =>
    (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === 'keydown' &&
        ((event as React.KeyboardEvent).key === 'Tab' ||
          (event as React.KeyboardEvent).key === 'Shift')
      ) {
        return;
      }
      setState({ ...state, [anchor]: open });
    };

  return (
    <Box
      sx={{ width: 'auto' }}
      className=' px-4 md:px-8 flex flex-col justify-between h-screen !bg-[#232323] overflow-auto'
      role='presentation'
      onClick={toggleDrawer('top', false)}
      onKeyDown={toggleDrawer('top', false)}
    >
      <Box className='flex flex-col w-full gap-8 items-center justify-center '>
        <Box className='w-full gap-8 h-min justify-center items-center flex'>
          <Box className='w-full flex flex-row justify-between items-center h-20'>
            <Image source={IMAGES.logo} classes='w-[200px] h-fit' />
            <IconButton
              icon={ICONS.menuCloseWhtie}
              classes='w-[28px] h-[28px]'
              onAction={onClose}
            />
          </Box>
        </Box>
        <Box className='flex flex-col gap-6 w-fit h-fit justify-center items-center'>
          {AIIDPRORECOVERY_NAV_MENU.map((item, index) => (
            <Box
              className='w-full md:h-14 cursor-pointer flex items-center justify-center'
              key={`${`key${index}`}`}
            >
              <Box className='flex justify-center'>
                <Text
                  title={item.text}
                  kind='subtitle1'
                  classes='hidden md:flex !text-[#BDBDBD] '
                />
                <Text
                  title={item.text}
                  kind='caption'
                  classes='flex md:hidden !text-[#BDBDBD] '
                />
              </Box>
            </Box>
          ))}
        </Box>
        <CommonButtonBase
          title='Begin Recovery'
          kind='red'
          classes='!font-semibold !mb-20 h-[71px]'
        />
      </Box>
    </Box>
  );
}

export default MobileNavbar;
