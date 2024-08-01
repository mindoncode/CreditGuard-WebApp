import { Box, Collapse, TableCell, TableRow, Typography } from '@mui/material';
import React, { useState } from 'react';

import { Image, Text } from '../../../../components';
import { ICONS } from '../../../../utils';

function MonitoringTableRow(props: any) {
  const { row } = props;
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
  };

  const handleMouseOver = () => {
    setHover(true);
  };
  const handleMouseLeave = () => {
    setHover(false);
  };

  return (
    <>
      <TableRow
        className='h-[70px] cursor-pointer'
        sx={{ '& > *': { borderBottom: 'unset' } }}
        onMouseOver={handleMouseOver}
        onClick={handleOpen}
        onMouseLeave={handleMouseLeave}
      >
        <TableCell
          className={`
            h-12 !border-none 
            ${hover && !open && '!bg-[#EEEEEE] rounded-l-2xl'}
            ${open && 'bg-gray-3 !rounded-tl-[18px]'} `}
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl gap-3'>
              <Image
                source={ICONS.calendarIcon}
                classes='hidden md:flex w-[19px] h-[19px]'
              />
              <Text title={row.alertDate} kind='content' />
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={`h-12  !border-none ${hover && '!bg-[#EEEEEE]'} ${open && 'bg-gray-3'}`}
          align='left'
        >
          <Text
            title={row.alertType}
            kind='content'
            classes='hidden md:flex !text-gray-800'
          />
          <Text
            title={
              row.alertType?.length > 9
                ? `${row.alertType.slice(0, 8)}...`
                : row.alertType
            }
            kind='content'
            classes='flex md:hidden !text-gray-800'
          />
        </TableCell>
        <TableCell
          className={`h-12 !border-none ${hover && !open && '!bg-[#EEEEEE] rounded-r-2xl'} ${open && 'bg-gray-3 !rounded-tr-[18px]'} `}
          align='left'
        >
          <Text
            title={
              row.source?.length > 9
                ? `${row.source.slice(0, 9)}...`
                : row.source
            }
            kind='content'
            classes='!flex md:!hidden !text-gray-800'
          />
          <Text
            title={row.source}
            kind='content'
            classes='!hidden md:!flex !text-gray-800'
          />
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell style={{ padding: 0, borderBottom: 0 }} colSpan={6}>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Box
              className={`flex flex-col px-4 w-full ${open && '!bg-gray-3 !rounded-b-[18px] border-t border-[#E5E5E5] border-b'}`}
            >
              <Box className='flex w-full items-center py-[14px]'>
                <Typography className='!text-gray-800 !text-sm break-all'>
                  {row.message}
                </Typography>
              </Box>
              <Box className='flex flex-col'>
                {row.options?.optionsData.map((item: any, index: number) => (
                  <Box
                    className='flex flex-row py-[14px]'
                    key={`${`key${index}`}`}
                  >
                    <Box className='min-w-[163.5px] md:!min-w-[246px] h-full flex !items-center'>
                      <Text
                        title={`${item.title}:`}
                        kind='content'
                        classes='!font-semibold !text-gray-800'
                      />
                    </Box>
                    <Box className='flex w-full flex-1 h-full !items-center'>
                      <Text
                        title={item.content}
                        kind='content'
                        classes='!text-gray-800'
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default MonitoringTableRow;
