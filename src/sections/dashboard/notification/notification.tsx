import { Box, Divider } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';

import { CardWithContainer, Text } from '../../../components';
import LoadingScreen from '../../../components/LoadingScreen';
import { getAlertsThunk } from '../../../redux/alert/thunk';
import { AnyObject } from '../../../types';
import NotificationItem from './notificationItem';

function Notification({ getAlerts, alert }: AnyObject) {
  const [resentNotifications, setRecentNotifications] = useState<AnyObject[]>(
    [],
  );
  const [earlierNotifications, setEarlierNotifications] = useState<AnyObject[]>(
    [],
  );

  useEffect(() => {
    const data = alert.data
      .filter((_alert: any) =>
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

    if (data.length > 6) {
      setRecentNotifications(
        data.filter((_alert: any) => _alert.reportId === data[0]?.reportId),
      );

      setEarlierNotifications(
        data.filter((_alert: any) => _alert.reportId !== data[0]?.reportId),
      );
    } else {
      setRecentNotifications(data);
      setEarlierNotifications([]);
    }
  }, [alert]);

  useEffect(() => {
    getAlerts();
  }, []);

  return (
    <Box>
      {!alert.data || alert.status === 'loading' ? (
        <LoadingScreen isFullScreen={false} isDarkMode />
      ) : (
        <Box>
          <Text
            classes='!font-bold !text-[32px] md:!text-[50px] text-white !leading-[65px] px-4 md:px-0'
            title='Notifications'
            reduce='50'
          />
          <CardWithContainer classes=' mt-[74px]'>
            <Box className='flex flex-col gap-6 !mb-14'>
              <Text
                title='Most Resent'
                kind='subtitle'
                classes='!font-semibold'
              />
              <Box className='flex flex-col '>
                {resentNotifications.map((notification, index) => (
                  <Box key={notification.id}>
                    <NotificationItem {...notification} />
                    {index !== resentNotifications.length - 1 && <Divider />}
                  </Box>
                ))}
              </Box>
            </Box>
            {earlierNotifications.length ? (
              <Box className='flex flex-col gap-6 !mb-6'>
                <Text
                  title='Earlier'
                  kind='subtitle'
                  classes='!font-semibold'
                />
                <Box className='flex flex-col '>
                  {earlierNotifications.map((notification, index) => (
                    <Box key={notification.id}>
                      <NotificationItem {...notification} />
                      {index !== earlierNotifications.length - 1 && <Divider />}
                    </Box>
                  ))}
                </Box>
              </Box>
            ) : (
              <Box />
            )}
            {/* <Box className='w-full md:w-[207px] h-12'>
              <CommonButton title='View more' kind='dark' />
            </Box> */}
          </CardWithContainer>
        </Box>
      )}
    </Box>
  );
}
export default connect(
  ({ alert }) => ({
    alert,
  }),
  {
    getAlerts: getAlertsThunk,
  },
)(Notification);
