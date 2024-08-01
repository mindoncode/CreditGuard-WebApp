import { Box, Collapse, TableCell, TableRow } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { AnyObject } from 'yup/lib/types';

import {
  CommonButton,
  IconTableButton,
  Image,
  Text,
} from '../../../../../components';
import { getDisputesThunk } from '../../../../../redux/dispute/thunk';
import { getDisputeLettersThunk } from '../../../../../redux/dispute-letter/thunk';
import { getFileUrlThunk } from '../../../../../redux/files/thunk';
import { ICONS } from '../../../../../utils';
import { getColor } from '../../../../../utils/colors';

enum Action {
  DOWNLOAD = 'download',
  PREVIEW = 'preview',
}

function DisputeRoundsTableRow({ getFileUrl, row, allOpen }: any) {
  const [open, setOpen] = useState(false);
  const [letterUrl, setLetterUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<AnyObject>({
    loading: false,
    actionIndex: -1,
    rowId: -1,
  });
  const [hover, setHover] = useState(false);
  // const { row, allOpen } = props;

  const handleOpen = () => {
    setOpen(!open);
  };

  useEffect(() => {
    if (allOpen) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [allOpen]);

  const handleMouseOver = () => {
    setHover(true);
  };
  const handleMouseLeave = () => {
    setHover(false);
  };

  const handleChangeRowHeader = (e: any) => {
    if (e.target.nodeName === 'INPUT') return;
    if (e.target.nodeName === 'BUTTON') return;
    handleOpen();
  };

  const downloadDisputeLetter = async (action: Action) => {
    // If string, means preview/download was triggered recently, and can be used to other sort of actions
    if (typeof letterUrl === 'string') {
      if (action === Action.DOWNLOAD) {
        const link = document.createElement('a');
        link.href = letterUrl;
        link.download = 'dispute-letter';
        link.click();
      } else if (action === Action.PREVIEW) {
        window.open(letterUrl);
      }
    } else {
      const letters = await Promise.all(
        row.lettersSent.map((letter: AnyObject) =>
          getFileUrl({ key: letter.disputeLetterFile }),
        ),
      );

      setLetterUrl(letters[0].payload.url);
    }

    setDownloading({
      loading: false,
      actionIndex: -1,
      rowId: -1,
    });
  };

  const actions = [
    () => {},
    () => downloadDisputeLetter(Action.DOWNLOAD),
    () => downloadDisputeLetter(Action.PREVIEW),
    () => {},
  ];

  const actionHandler = (index: number) => {
    actions[index]();
    setDownloading({
      loading: true,
      actionIndex: index,
      rowId: row.id,
    });
  };

  return (
    <>
      <TableRow
        className='h-[70px] !border-t !border-gray-50 cursor-pointer'
        sx={{ '& > *': { borderBottom: 'unset' } }}
        onClick={(e) => handleChangeRowHeader(e)}
        onMouseOver={handleMouseOver}
        onMouseLeave={handleMouseLeave}
      >
        <TableCell
          className={`!p-2 !pl-4 h-12 !border-none 
          ${hover && !open && '!bg-[#EEEEEE] rounded-l-2xl'}
          ${open && 'bg-gray-3 !rounded-tl-[18px]'} `}
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row  gap-3'>
              <Image source={ICONS.roundIcon} classes='w-[19px] h-[19px]' />
              <Text title={row.round} kind='content' classes='' />
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={`
            !p-2 h-12 !border-none 
            ${hover && '!bg-[#EEEEEE]'}
            ${open && 'bg-gray-3'}`}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl gap-3'>
              <Image source={ICONS.calendarIcon} classes='w-[19px] h-[19px]' />
              <Text title={row.date} kind='content' classes='' />
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={`!p-2 h-12 !border-none ${hover && '!bg-[#EEEEEE]'}  ${open && 'bg-gray-3'}`}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{ backgroundColor: `${getColor(row.transUnion)}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: getColor(row.transUnion) }}
                />
                {row.transUnion}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={`!p-2 h-12  !border-none ${hover && '!bg-[#EEEEEE]'} ${open && 'bg-gray-3'}`}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{ backgroundColor: `${getColor(row.experian)}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: getColor(row.experian) }}
                />
                {row.experian}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={`!p-2 h-12 !border-none ${hover && '!bg-[#EEEEEE]'} ${open && 'bg-gray-3'}`}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{ backgroundColor: `${getColor(row.equifax)}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: getColor(row.equifax) }}
                />
                {row.equifax}
              </Box>
            </Box>
          </Box>
        </TableCell>

        <TableCell
          className={`!border-none !py-0 ${hover && !open && '!bg-[#EEEEEE] rounded-r-2xl'} ${open && 'bg-gray-3 !rounded-tr-[18px]'}`}
        >
          <IconTableButton
            icon={open ? ICONS.minusWhiteIcon : ICONS.plusDarkIcon}
            hoverIcon={open ? ICONS.minusWhiteIcon : ICONS.plusWhiteIcon}
            iconClasses={`w-4 ${open ? 'h-[2px]' : 'h-4'}`}
            classes={`!w-[52px] !min-w-[52px] !h-[52px] !text-gray-900 ${open ? '!bg-red-500' : '!bg-white'}  hover:!text-white !rounded-2xl ${open && '!bg-red-500'}`}
            onAction={() => handleOpen()}
          />
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell style={{ padding: 0, borderBottom: 0 }} colSpan={6}>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Box
              className={`flex w-full items-end justify-end ${open && '!bg-gray-3 !rounded-b-[18px] border-t border-gray-50'}`}
            >
              <Box sx={{ margin: 1 }} className='flex flex-row gap-4 '>
                {row.options.length > 0 &&
                  row.options.map(
                    (item: any, index: number) =>
                      item.status && (
                        <Box key={`${`key${index}`}`}>
                          <CommonButton
                            title={item.option}
                            kind={`${item?.type === 'dark' ? 'dark' : 'light'}`}
                            classes={`${item?.type === 'dark' ? '!text-white' : '!text-black'} !px-4 !py-[14px]`}
                            onAction={() => actionHandler(index)}
                            loading={
                              downloading.loading &&
                              downloading.actionIndex === index &&
                              downloading.rowId === row.id
                            }
                            disabled={downloading.loading}
                          />
                        </Box>
                      ),
                  )}
              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default connect(({ user, address }) => ({ user, address }), {
  getDisputeLetters: getDisputeLettersThunk,
  getDisputes: getDisputesThunk,
  getFileUrl: getFileUrlThunk,
})(DisputeRoundsTableRow);
