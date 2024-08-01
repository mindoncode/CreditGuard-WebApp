import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { CommonButton, Text } from '../../../../components';
import CommonButtonAnother from '../../../../components/CommonButtonAnother';
import CommonButtonEllipsis from '../../../../components/CommonButtonEllipsis';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { AnyObject } from '../../../../types';
import { ICONS, IMAGES } from '../../../../utils';
import { getChats } from '../../../../utils/chats';

const LeftSidebarPropTypes = {
  selectedId: PropTypes.bool.isRequired,
  page: PropTypes.string.isRequired,
  newChat: PropTypes.bool.isRequired,
  onNew: PropTypes.func.isRequired,
  chatHistory: PropTypes.array.isRequired,
  getChat: PropTypes.func.isRequired,
};
type Props = InferProps<typeof LeftSidebarPropTypes> | AnyObject;

function LeftSidebar(props: Props) {
  const { selectedId, page, newChat, chatHistory, getChat } = props;

  const navigate = useNavigate();
  const location = useLocation();
  const [data, setData] = useState({ today: [], yesterday: [], previous: [] });

  useEffect(() => {
    if (chatHistory?.length > 0) {
      const chats = getChats(chatHistory);
      setData(chats);
    }
  }, [chatHistory]);

  const handleChat = (subpage: string) => {
    if (
      subpage === 'new' &&
      location.pathname === PATH_DASHBOARD.general.advisor
    ) {
      // onNew();
    } else {
      navigate(`/dashboard/advisor/${subpage}`);
    }
  };

  const handleHistoryChat = (str: string, id: number) => {
    getChat();
    navigate(`/dashboard/advisor/chat/${id}`);
  };

  return (
    <Box className='flex flex-col w-full h-full !px-8 gap-8  overflow-auto !py-8 myLeftSideBar'>
      <Box className='flex flex-col gap-4'>
        <CommonButtonAnother
          title='New Chat'
          kind={`${page === 'new' || location.pathname.includes('new') ? 'darkNotHover' : 'gray'}`}
          icon={
            page === 'new' || location.pathname.includes('new')
              ? IMAGES.newChatPrefixIconInvert
              : IMAGES.newChatPrefixIconInvert
          }
          iconClasses='w-8 h-8 mr-2'
          classes='flex flex-row !justify-between !px-6 !h-[60px] !text-[#575757]'
          suffix={
            page === 'new' || location.pathname.includes('new')
              ? ICONS.editWhiteIcon
              : ICONS.newChatEdit
          }
          suffixClasses='w-6 h-6 '
          onAction={() => handleChat('new')}
        />
        <CommonButton
          title='Popular prompts'
          kind={`${page === 'prompts' || location.pathname.includes('prompts') ? 'darkNotHover' : 'gray'}`}
          icon={
            page === 'prompts' || location.pathname.includes('prompts')
              ? ICONS.sparkleWhiteIcon
              : ICONS.sparkle
          }
          iconClasses='w-4 h-4 mr-2'
          classes='flex flex-row !pl-6 !justify-start !text-[#575757]'
          onAction={() => handleChat('all-prompts')}
        />
      </Box>
      <Box className='flex flex-col gap-8'>
        {data.today.length > 0 && (
          <Box className='flex flex-col gap-4'>
            <Text title='Today' kind='caption' classes='!font-semibold' />
            <Box className='flex flex-col gap-4'>
              {data.today.map((chat: any, index: number) => (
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
                  titleClasses={`${selectedId === chat.id ? '!text-white' : '!text-gray-900'} !text-[#575757] !truncate !w-[186px]  !text-sm !text-left`}
                  onAction={() => handleHistoryChat('chatHistory', chat.id)}
                />
              ))}
            </Box>
          </Box>
        )}
        {data.yesterday.length > 0 && (
          <Box className='flex flex-col gap-4'>
            <Text title='Yesterday' kind='caption' classes='!font-semibold' />
            <Box className='flex flex-col gap-4 duration-1000'>
              {newChat && (
                <CommonButtonEllipsis
                  title='How does my credit score align with the national average, and what steps can improve my standing?'
                  kind='darkNotHover'
                  icon={ICONS.chatTextWhiteIcon}
                  iconClasses='w-4 h-4 !mr-2 '
                  classes='!px-6 '
                  titleClasses='!text-white !text-[#575757] !truncate !w-[186px]  !text-sm !text-left'
                  onAction={() => {}}
                />
              )}
              {data.yesterday.map((chat: any, index: number) => (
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
                  titleClasses={`${selectedId === chat.id ? '!text-white' : '!text-gray-900'} !text-[#575757] !truncate !w-[186px]  !text-sm !text-left`}
                  onAction={() => handleHistoryChat('chatHistory', chat.id)}
                />
              ))}
            </Box>
          </Box>
        )}
        {data.previous.length > 0 && (
          <Box className='flex flex-col gap-4'>
            <Text
              title='Previous 7 Days'
              kind='caption'
              classes='!font-semibold'
            />
            <Box className='flex flex-col gap-4'>
              {data.previous.map((chat: any, index: number) => (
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
                  titleClasses={`${selectedId === chat.id ? '!text-white' : '!text-gray-900'} !text-[#575757] !truncate !w-[186px]  !text-sm !text-left`}
                  onAction={() => handleHistoryChat('chatHistory', chat.id)}
                />
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default LeftSidebar;
