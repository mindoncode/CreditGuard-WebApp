import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import Animation from '../../../../assets/images/animation.gif';
import { CommonButton, Image, Markdown, Text } from '../../../../components';
import MessageInput from '../../../../components/MessageInput';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { AnyObject } from '../../../../types';
import { ICONS, IMAGES } from '../../../../utils';

const AdvisorChatPropTypes = {
  data: PropTypes.array.isRequired,
  onOpenSidebar: PropTypes.func.isRequired,
  onSendMsg: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
type Props = InferProps<typeof AdvisorChatPropTypes> | AnyObject;

function AdvisorChat(props: Props) {
  const { onOpenSidebar, data, onSendMsg, loading } = props;
  const navigate = useNavigate();
  const myRef = useRef<any>(null);

  const handleSentMsg = (msg: string) => {
    onSendMsg(msg);
  };

  useEffect(() => {
    if (myRef.current) {
      myRef.current.scrollTop = myRef.current.scrollHeight;
    }
  }, [loading]);

  return (
    <Box className='flex flex-col w-full md:!pl-6 md:pr-0 md:!pt-6 gap-8 '>
      <Box className='flex flex-row gap-4 md:hidden !mb-6 md:!mb-8'>
        <CommonButton
          title='Chat History'
          classes='!text-[#575757]'
          icon={ICONS.leftArrowSmallIcon}
          iconClasses='w-4 h-4 mr-2'
          kind='gray'
          onAction={onOpenSidebar}
        />
        <CommonButton
          title='New Chat'
          icon={ICONS.chatEditBlack}
          iconClasses='w-4 h-4 mr-2'
          kind='gray'
          onAction={() => navigate(PATH_DASHBOARD.general.advisor)}
        />
      </Box>
      <Box
        className='flex flex-col w-full gap-8 flex-1 overflow-auto md:!pr-6 myScrollbar'
        ref={myRef}
      >
        {data[0]?.history.map((item: any, index: number) => (
          <Box className='flex flex-col gap-8' key={`${`key${index}`}`}>
            {item[0] && (
              <Box className='flex flex-row gap-[9px]'>
                <Box className='flex flex-col flex-1'>
                  <Box className='flex justify-end'>
                    <Text title='You' kind='comment' classes='!font-semibold' />
                  </Box>
                  <Box className='p-6 flex flex-col gap-2 !bg-gray-50 !rounded-tl-2xl !rounded-b-2xl '>
                    <Text
                      title={item[0].text}
                      classes='!leading-[24px] !tracking-[0.0px]'
                    />
                    <Text
                      title={item[0].createdAt}
                      classes='!text-xs !text-[#898989] '
                    />
                  </Box>
                </Box>
                <Box className='flex !w-6'>
                  <Image source={ICONS.userAvatar} classes='!w-full !h-6' />
                </Box>
              </Box>
            )}
            {item[1] && (
              <Box className='flex flex-row gap-[9px]'>
                <Box className='flex !w-6'>
                  <Image source={IMAGES.logoShort} classes='!w-full !h-6' />
                </Box>
                <Box className='flex flex-col flex-1 w-full'>
                  <Box className='flex'>
                    <Text
                      title='AI Advisor'
                      kind='comment'
                      classes='!font-semibold'
                    />
                  </Box>
                  <Box className='p-6 flex flex-col gap-2 !bg-gray-900 !rounded-tr-2xl !rounded-b-2xl'>
                    <Markdown
                      content={item[1].text}
                      classes='!text-white !leading-[24px] !tracking-[0.0px]'
                    />
                    <Text
                      title={item[1].createdAt}
                      classes='!text-xs !text-[#898989]'
                    />
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        ))}
        {loading && (
          <div className='flex'>
            <Box className='flex !w-6'>
              <Image source={IMAGES.logoShort} classes='!w-full !h-6' />
            </Box>
            <Image source={Animation} classes='w-15 h-10 ml-2 object-contain' />
          </div>
        )}
      </Box>
      <Box className='md:!mr-8'>
        <MessageInput onSendMsg={handleSentMsg} />
      </Box>
    </Box>
  );
}

export default AdvisorChat;
