import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React from 'react';

import { CommonButton, Image, Text } from '../../../components';
import { ICONS } from '../../../utils';

function CreditResponseTable({ creditResponses, handleViewResponse }: any) {
  return (
    <Table aria-label='simple table'>
      <TableHead className='!p-2'>
        <TableRow className='hidden md:flex  !h-[45px] '>
          <TableCell className='!py-0 !pr-0 !border-none !bg-white !rounded-l-2xl xl:!w-[756px]'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Title'
            />
            <Text classes='block md:hidden' title='Title' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white '>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Bureau'
            />
            <Text classes='block md:hidden' title='Bureau' />
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none !bg-white'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Date'
            />
            <Text classes='block md:hidden' title='Date' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white !rounded-r-2xl xl:!w-[178px]'>
            <Box className='flex justify-center items-center pr-2'>
              <Box className=' !bg-transparent' />
            </Box>
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        <TableRow className='h-2' />
        {creditResponses.map((item: any) => (
          <TableRow
            key={item.id}
            className='!h-[70px] cursor-pointer'
            sx={{ '& > *': { borderBottom: 'unset' } }}
          >
            <TableCell className='!px-4 !py-0'>
              <Box className='flex flex-row gap-2 items-center'>
                <Image source={ICONS.envelope} classes='w-6 h-6' />
                <Text
                  title={item.title}
                  kind='content'
                  classes='!text-gray-800 !font-medium'
                />
              </Box>
            </TableCell>
            <TableCell className='!px-[3px] !py-0'>
              <Text
                title={item.bureau}
                kind='content'
                classes='!text-gray-800'
              />
            </TableCell>
            <TableCell className='!px-[3px] !py-0'>
              <Text title={item.date} kind='content' classes='!text-gray-800' />
            </TableCell>
            <TableCell className='!pl-0 !pr-4 !py-0'>
              <Box className='flex flex-row justify-center'>
                <CommonButton
                  suffix={ICONS.viewfileEye}
                  title='View Response'
                  suffixClassesClasses='!w-4 !h-4'
                  kind=''
                  classes='!text-sm !bg-gray-100 !text-gray-90070 !flex !flex-row !gap-2'
                  onAction={handleViewResponse}
                />
              </Box>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default CreditResponseTable;
