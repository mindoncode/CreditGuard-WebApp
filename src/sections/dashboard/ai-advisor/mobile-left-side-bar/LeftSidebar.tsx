import { Box, Drawer } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { IconButton, Text } from '../../../../components';
import CommonButtonEllipsis from '../../../../components/CommonButtonEllipsis';
import { AnyObject } from '../../../../types';
import { ICONS } from '../../../../utils';
import { getChats } from '../../../../utils/chats';

const ChatHistoryNavbarPropTypes = {
  selectedId: PropTypes.number.isRequired,
  isOpenSidebar: PropTypes.bool.isRequired,
  onCloseSidebar: PropTypes.func.isRequired,
  chatHistory: PropTypes.array.isRequired,
  getChat: PropTypes.func.isRequired,
};
type Props = InferProps<typeof ChatHistoryNavbarPropTypes> | AnyObject;

function ChatHistoryNavbar(props: Props) {
  const { isOpenSidebar, onCloseSidebar, selectedId, chatHistory, getChat } =
    props;
  const navigate = useNavigate();
  const [datas, setDatas] = useState({
    today: [],
    yesterday: [],
    previous: [],
  });

  useEffect(() => {
    if (chatHistory?.length > 0) {
      const chats = getChats(chatHistory);
      setDatas(chats);
    }
  }, [chatHistory]);

  const handleHistoryChat = (str: string, id: number) => {
    getChat();
    navigate(`/dashboard/advisor/chat/${id}`);
  };

  return (
    <Drawer
      anchor='left'
      open={isOpenSidebar}
      hideBackdrop
      onClose={onCloseSidebar}
      sx={{
        '& .MuiDrawer-paper': {
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
          width: 'calc(100vw - 36px) !important',
        },
      }}
    >
      <Box className='flex flex-col w-full h-full !px-4 overflow-auto gap-8 !py-8'>
        <Box className='flex flex-row justify-between'>
          <Text title='Chat History' kind='title1' />
          <IconButton
            icon={ICONS.arrowleftline}
            iconClasses='w-8 h-8'
            onAction={() => onCloseSidebar()}
          />
        </Box>
        <Box className='flex flex-col gap-8'>
          {datas.today.length > 0 && (
            <Box className='flex flex-col gap-4'>
              <Text title='Today' kind='caption' classes='!font-semibold' />
              <Box className='flex flex-col gap-4'>
                {datas.today.map((chat: any, index: number) => (
                  <CommonButtonEllipsis
                    key={`${`key${index}`}`}
                    title={chat.title}
                    kind={`${selectedId === chat.id ? 'darkNotHover' : 'gray'}`}
                    icon={
                      selectedId === chat.id
                        ? ICONS.chatTextWhiteIcon
                        : ICONS.chatTextIcon
                    }
                    iconClasses='w-4 h-4 !mr-2 '
                    classes='!px-6 '
                    titleClasses={`${selectedId === chat.id ? '!text-white' : '!text-gray-900'} !text-[#575757] !truncate !w-[186px]  !text-sm`}
                    onAction={() => handleHistoryChat('chatHistory', chat.id)}
                  />
                ))}
              </Box>
            </Box>
          )}
          {datas.yesterday.length > 0 && (
            <Box className='flex flex-col gap-4'>
              <Text title='Yesterday' kind='caption' classes='!font-semibold' />
              <Box className='flex flex-col gap-4'>
                {datas.yesterday.map((chat: any, index: number) => (
                  <CommonButtonEllipsis
                    key={`${`key${index}`}`}
                    title={chat.title}
                    kind={`${selectedId === chat.id ? 'darkNotHover' : 'gray'}`}
                    icon={
                      selectedId === chat.id
                        ? ICONS.chatTextWhiteIcon
                        : ICONS.chatTextIcon
                    }
                    iconClasses='w-4 h-4 !mr-2 '
                    classes='!px-6 '
                    titleClasses={`${selectedId === chat.id ? '!text-white' : '!text-gray-900'} !text-[#575757] !truncate !w-[186px]  !text-sm`}
                    onAction={() => handleHistoryChat('chatHistory', chat.id)}
                  />
                ))}
              </Box>
            </Box>
          )}
          {datas.previous.length > 0 && (
            <Box className='flex flex-col gap-4'>
              <Text
                title='Previous 7 Days'
                kind='caption'
                classes='!font-semibold'
              />
              <Box className='flex flex-col gap-4'>
                {datas.previous.map((chat: any, index: number) => (
                  <CommonButtonEllipsis
                    key={`${`key${index}`}`}
                    title={chat.title}
                    kind={`${selectedId === chat.id ? 'darkNotHover' : 'gray'}`}
                    icon={
                      selectedId === chat.id
                        ? ICONS.chatTextWhiteIcon
                        : ICONS.chatTextIcon
                    }
                    iconClasses='w-4 h-4 !mr-2 '
                    classes='!px-6 '
                    titleClasses={`${selectedId === chat.id ? '!text-white' : '!text-gray-900'} !text-[#575757] !truncate !w-[186px]  !text-sm`}
                    onAction={() => handleHistoryChat('chatHistory', chat.id)}
                  />
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}

export default ChatHistoryNavbar;
