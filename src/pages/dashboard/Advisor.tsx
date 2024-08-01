import { Box, Container, Divider } from '@mui/material';
import { format, parse } from 'date-fns';
import React, { useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { CardWithContainer } from '../../components';
import { toast } from '../../components/NotiStackProvider';
import Page from '../../components/Page';
import { AI_HOST_API } from '../../config';
import useResponsive from '../../hooks/useResponsive';
import { getChatThunk } from '../../redux/chat/thunk';
import AdvisorContent from '../../sections/dashboard/ai-advisor/advisor-content/AdvisorContent';
import LeftSidebar from '../../sections/dashboard/ai-advisor/left-side-bar/LeftSidebar';
import ChatHistoryNavbar from '../../sections/dashboard/ai-advisor/mobile-left-side-bar/LeftSidebar';
import { AnyObject } from '../../types';
import http from '../../utils/http';

interface HistoryProps {
  chatId: string;
  sender: string;
  text: string;
  createdAt: string;
}

function Advisor({ chat, report, getChat }: AnyObject) {
  const location = useLocation();
  const [page, setPage] = useState('');
  const [data, setData] = useState<any[]>([]);
  const [id, setId] = useState(0);
  const [open, setOpen] = useState(false);
  const [newChat, setNewChat] = useState<boolean>(false);
  const [loadingChat, setLoadingChat] = useState<boolean>(false);
  const navigate = useNavigate();
  const isMobile = useResponsive('down', 'sm');

  const convertDateString = (
    dateString: string,
    includeTime: boolean = false,
  ) => {
    const parsedDate = parse(
      dateString,
      "yyyy-MM-dd'T'HH-mm-ss.SSS",
      new Date(),
    );

    return includeTime
      ? format(parsedDate, 'HH:mm')
      : format(parsedDate, 'yyyy-MM-dd');
  };

  const fetchChatList = async () => {
    setLoadingChat(true);
    try {
      await getChat();
    } catch (error) {
      console.error('Error fetching chat:', error);
    } finally {
      setLoadingChat(false);
    }
  };

  useEffect(() => {
    fetchChatList();
  }, [getChat]);

  const convertChatData = (date: any) => {
    let chatData = [];
    if (date) {
      chatData = date.map((chatItem: any, index: number) => ({
        id: index + 1,
        chatId: chatItem['chat-id'],
        createdDate: convertDateString(chatItem['chat-id']),
        title: chatItem.chat_history[0].input,
        history: chatItem.chat_history.map((entry: any) => [
          {
            sender: 'you',
            text: entry.input,
            createdAt: convertDateString(chatItem['chat-id'], true),
          },
          {
            sender: 'aibot',
            text: entry.response,
            createdAt: convertDateString(chatItem['chat-id'], true),
          },
        ]),
      }));
    }
    return chatData;
  };

  const chatHistory = useMemo(() => {
    if (chat) {
      return convertChatData(chat);
    }
    return [];
  }, [chat]);

  useEffect(() => {
    setOpen(false);
    setNewChat(false);

    const url = location.pathname;
    if (url.includes('new')) {
      setPage('new');
      setId(-1);
      setData([]);
    } else if (url.includes('all-prompts')) {
      setId(-1);
      setPage('prompts');
    } else if (url.includes('chat')) {
      setPage('chat');
      const idParam = parseInt(url.split('/').reverse()[0], 10);
      setId(idParam);
      const filteredData = chatHistory.filter(
        (item: any) => item.id === idParam,
      );
      setData(filteredData);
    } else if (url.includes('insight')) {
      setPage('insight');
    } else if (url.includes('financialLiteracy')) {
      setPage('financialLiteracy');
    } else if (url.includes('fcra-empowerment')) {
      setPage('fcra-empowerment');
    } else if (url.includes('identifyTheft')) {
      setPage('identifyTheft');
    } else if (url.includes('recovery')) {
      setPage('recovery');
    } else if (url.includes('entrepreneurs')) {
      setPage('entrepreneurs');
    }
  }, [location, chatHistory]);

  const addMessageHistory = (msgList: HistoryProps[]) => {
    setData((prevData) => [
      {
        ...prevData[0],
        history: prevData[0].history?.concat([msgList]),
      },
    ]);
  };

  const handleChat = async (msg: string, firstChat: boolean = false) => {
    setLoadingChat(true);
    const now = new Date();
    const chatId =
      data[0]?.chatId || now.toISOString().replace(/[:]/g, '-').slice(0, 23);
    const payload = {
      user_input: msg,
      chat_id: chatId,
      credit_report_s3_key: report.data.s3Key ?? '',
    };
    const history: HistoryProps[] = [
      {
        sender: 'you',
        text: msg,
        createdAt: `${now.getHours()}:${now.getMinutes()}`,
        chatId,
      },
    ];
    if (!firstChat) {
      addMessageHistory(history);
    }
    try {
      const response = await http.post(`/chat`, payload, {
        baseURL: AI_HOST_API.BASE_URL,
      });
      history.push({
        sender: 'aibot',
        text: response.data,
        createdAt: `${now.getHours()}:${now.getMinutes()}`,
        chatId,
      });
      setLoadingChat(false);
      if (!firstChat) {
        addMessageHistory(history);
      }
      return history;
    } catch (error: any) {
      setLoadingChat(false);
      toast.error(error?.detail || 'Error !!!');
      return [];
    }
  };

  const handeMessage = async (msg: string) => {
    const history = await handleChat(msg, true);
    if (history.length) {
      await getChat();
      navigate(`/dashboard/advisor/chat/${chatHistory.length + 1}`);
    }
  };

  const handleChatMsg = async (msg: string) => {
    await handleChat(msg, false);
  };

  return (
    <Page title='Advisor'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 md:pb-[105px]'
      >
        <CardWithContainer classes='md:!h-[771px] !h-[calc(100vh-150px)] !mb-0 !mx-auto !-mt-[56px] md:!py-0 !overflow-auto md:!px-0'>
          <Box className='flex flex-row w-full h-full !gap-6'>
            <ChatHistoryNavbar
              isOpenSidebar={open}
              selectedId={id}
              chatHistory={chat}
              getChat={getChat}
              onCloseSidebar={() => setOpen(false)}
            />
            <Box className='hidden md:flex w-[322px] h-full'>
              <LeftSidebar
                selectedId={id}
                page={page}
                newChat={newChat}
                chatHistory={chat}
                getChat={getChat}
                onNew={() => setNewChat(true)}
              />
              <Divider className='hidden md:flex w-[1px] h-full !border-r !border-gray-100' />
            </Box>
            <Box className='flex flex-1 h-full w-full !overflow-auto'>
              <AdvisorContent
                page={page}
                data={data}
                newChat={newChat}
                onOpenSidebar={() => setOpen(true)}
                onSendMsg={handeMessage}
                onChatMsg={handleChatMsg}
                loading={loadingChat}
              />
            </Box>
          </Box>
        </CardWithContainer>
      </Container>
    </Page>
  );
}

// export default Advisor;
export default connect(
  ({ chat, report }) => ({
    chat: chat.data,
    report: report.data,
  }),
  {
    getChat: getChatThunk,
  },
)(Advisor);
