import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  SvgIcon,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useSnackbar } from 'notistack';
import React, { useMemo, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import ChatDotsIcon from '../../../assets/icons/ChatDotsIcon';
import LogoutIcon from '../../../assets/icons/LogoutIcon';
import NutIcon from '../../../assets/icons/NutIcon';
import { Text } from '../../../components';
import IconButton from '../../../components/IconButtonAnim';
import MenuPopover from '../../../components/MenuPopover';
import MyAvatar from '../../../components/MyAvatar';
import useAuth from '../../../hooks/useAuth';
import useIsMounted from '../../../hooks/useIsMounted';
import { getFileUrlThunk } from '../../../redux/files/thunk';
import { PATH_AUTH, PATH_DASHBOARD } from '../../../routes/paths';
import { Any, AnyObject } from '../../../types';

function AccountPopover({ getFileUrl }: AnyObject) {
  const navigate = useNavigate();
  const { userData, logout } = useAuth();
  const isMountedRef = useIsMounted();
  const [open, setOpen] = useState<null | HTMLElement>(null);
  const { enqueueSnackbar } = useSnackbar();

  const [picture, setPicture] = useState<string | undefined>();

  const loadProfilePicture = async (key: string) => {
    const fileUrl = await getFileUrl({ key });
    setPicture(fileUrl.payload.url);
  };

  useMemo(() => {
    if (userData?.picture) {
      loadProfilePicture(userData.picture);
    }
  }, [userData?.picture]);

  const handleOpen = (event: Any) => {
    setOpen(event.currentTarget);
  };

  const handleClose = () => {
    setOpen(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate(PATH_AUTH.login, { replace: true });

      if (isMountedRef.current) {
        handleClose();
      }
    } catch (error) {
      enqueueSnackbar('Unable to logout!', { variant: 'error' });
    }
  };

  const MENU_OPTIONS = [
    {
      label: 'Account Settings',
      linkTo: PATH_DASHBOARD.general.accountSettings,
      icon: NutIcon,
      color: 'black',
    },
    {
      label: 'Contact Us',
      linkTo: PATH_DASHBOARD.root,
      icon: ChatDotsIcon,
      color: 'black',
    },
    {
      label: 'Logout',
      onClick: handleLogout,
      icon: LogoutIcon,
      color: 'primary',
    },
  ];

  const handleLink = (url: string) => {
    navigate(url);
  };

  return (
    <Box>
      <IconButton
        onClick={handleOpen}
        sx={{
          p: 0,
          ...(open
            ? {
                '&:before': {
                  zIndex: 1,
                  content: "''",
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  position: 'absolute',
                  bgcolor: (theme: AnyObject) =>
                    alpha(theme.palette.grey[900], 0.2),
                },
              }
            : {}),
        }}
      >
        <MyAvatar src={picture} sx={{ height: 58, width: 58 }} />
      </IconButton>

      <MenuPopover
        open={Boolean(open)}
        anchorEl={open}
        onClose={handleClose}
        sx={{
          width: 213,
          p: 0,
          mt: 1.5,
          '& .MuiMenuItem-root': {
            typography: 'body2',
            borderRadius: 0.75,
          },
        }}
      >
        <List disablePadding>
          {MENU_OPTIONS.map((option, index) => (
            <Box key={`${`key${index}`}`}>
              <ListItemButton
                onClick={() => {
                  if (option.onClick) {
                    option.onClick();
                  } else {
                    handleLink(option.linkTo);
                  }
                }}
                className='!p-6 flex flex-row gap-4 hover:!text-red-500'
              >
                <SvgIcon component={option.icon} sx={{ p: 0.3 }} />
                <ListItemText
                  primary={
                    <Text
                      title={option.label}
                      kind='content'
                      classes='!text-gray-900'
                    />
                  }
                />
              </ListItemButton>
              <Divider component='li' />
            </Box>
          ))}
        </List>
      </MenuPopover>
    </Box>
  );
}

export default connect(null, {
  getFileUrl: getFileUrlThunk,
})(AccountPopover);
