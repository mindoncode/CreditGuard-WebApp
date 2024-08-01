import {
  alpha,
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemSecondaryAction,
  ListItemText,
  Typography,
} from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { CommonButton, Image, Text } from '../../../components';
import { IconButtonAnimate } from '../../../components/animate';
import Iconify from '../../../components/Iconify';
import MenuPopover from '../../../components/MenuPopover';
import { getAlertsThunk } from '../../../redux/alert/thunk';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { COLORS, ICONS } from '../../../utils';

const NotificationItemPropTypes = {
  isUnRead: PropTypes.bool,
  description: PropTypes.string,
  type: PropTypes.string,
};

type NotificationItemTypes =
  | InferProps<typeof NotificationItemPropTypes>
  | AnyObject;

function NotificationItem({
  type,
  description,
  isUnRead,
}: NotificationItemTypes) {
  let icon;

  switch (type) {
    case 'score':
      icon = ICONS.creditscoreIcon;
      break;
    case 'report':
      icon = ICONS.presentationPieIcon;
      break;
    case 'dispute':
      icon = ICONS.checkCircleIcon;
      break;
    default:
      icon = '';
  }

  return (
    <>
      <ListItemButton
        sx={{
          ...(isUnRead && {
            bgcolor: (theme: AnyObject) =>
              alpha(theme.palette.secondary.main, 0.08),
          }),
        }}
        className='!p-6'
      >
        {type && <Image source={icon} classes='w-6 h-6 mr-4' />}
        <ListItemText
          primary={<Typography variant='body2'>{description}</Typography>}
        />
        {isUnRead && (
          <ListItemSecondaryAction>
            <Iconify
              icon='carbon:dot-mark'
              width={14}
              height={14}
              sx={{
                color: COLORS.green500,
              }}
            />
          </ListItemSecondaryAction>
        )}
      </ListItemButton>
      <Divider component='li' />
    </>
  );
}

NotificationItem.propTypes = NotificationItemPropTypes;

function NotificationsPopover({ alert, getAlerts }: AnyObject) {
  const btnRef = useRef<any>();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<AnyObject[]>([]);

  useEffect(() => {
    if (alert.data) {
      const data = alert.data
        ?.filter((_alert: any) =>
          ['REPORT', 'SCORE', 'DISPUTE'].includes(_alert.alertType),
        )
        .map((_alert: any) => ({
          id: `${_alert.id}`,
          description: _alert.message,
          type: _alert.alertType.toLowerCase(),
          isUnRead: false,
          reportId: _alert.reportId || _alert.report.id,
          createdAt: new Date(_alert.createdAt),
        }))
        .sort(
          (_alert1: AnyObject, _alert2: AnyObject) =>
            +_alert2.reportId - +_alert1.reportId,
        );
      setNotifications(data?.slice(0, 5) || []);
    }
  }, [alert.data]);

  useEffect(() => {
    getAlerts();
  }, []);

  const [open, setOpen] = useState(null);

  const totalUnRead = notifications.filter(
    (item) => item.isUnRead === true,
  ).length;

  const handleOpen = (event: AnyObject) => {
    btnRef.current.style.backgroundColor = COLORS.white;
    setOpen(event.currentTarget);
  };

  const handleClose = () => {
    btnRef.current.style.backgroundColor = COLORS.gray850;
    setOpen(null);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        isUnRead: false,
      })),
    );
  };

  const getImage = () => {
    if (open) {
      return totalUnRead === 0 ? ICONS.bellDark : ICONS.bellDarkActive;
    }
    return totalUnRead === 0 ? ICONS.bell : ICONS.bellActive;
  };

  return (
    <>
      <IconButtonAnimate
        onClick={handleOpen}
        className='notifi-btn'
        ref={btnRef}
        sx={{
          width: 58,
          height: 58,
          background: (theme: AnyObject) =>
            open ? theme.palette.grey[100] : theme.palette.grey[800],
          color: (theme: AnyObject) =>
            open ? theme.palette.grey[800] : theme.palette.grey[300],
        }}
      >
        <Image source={getImage()} />
      </IconButtonAnimate>

      <MenuPopover
        open={Boolean(open)}
        anchorEl={open}
        onClose={handleClose}
        sx={{ width: 431, p: 0, mt: 1.5 }}
        className='notifi-popover'
      >
        <Box className='flex items-center !pt-[30px] !pb-6 !px-6 justify-between'>
          <Text title='Notifications' kind='caption' classes='!font-semibold' />
          <CommonButton
            title='Mark all as a read'
            kind='transparentUnderline'
            classes='!px-0 !h-fit'
            onAction={handleMarkAllAsRead}
          />
        </Box>

        <Divider />

        <Box sx={{ height: 'auto' }}>
          <List disablePadding>
            {notifications.map((notification) => (
              <NotificationItem key={notification.id} {...notification} />
            ))}
          </List>
        </Box>
        <Box className='flex items-center justify-center'>
          <CommonButton
            title='See All Notifications'
            kind='transparentUnderline'
            classes='!px-0 !h-fit !py-6'
            onAction={() => navigate(PATH_DASHBOARD.general.notifications)}
          />
        </Box>
      </MenuPopover>
    </>
  );
}

export default connect(
  ({ alert }) => ({
    alert,
  }),
  {
    getAlerts: getAlertsThunk,
  },
)(NotificationsPopover);
