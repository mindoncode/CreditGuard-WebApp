import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React from 'react';

import { Text } from '../../../../components';
import CommonButtonBase from '../../../../components/CommonButtonBase';
import { getColor } from '../../../../utils/colors';

function BitDefenderTable({ data }: any) {
  return (
    <Table aria-label='simple table'>
      <TableHead className='!p-2'>
        <TableRow className='hidden md:flex  !h-[45px] '>
          <TableCell className='!py-0 !pr-0 !border-none !bg-white !rounded-l-2xl md:!w-[492px]'>
            <Text
              classes=' !font-medium !text-black'
              kind='content'
              title='Product'
            />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white w-1/4'>
            <Text
              classes=' !font-medium !text-black'
              kind='content'
              title='Devices'
            />
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none !bg-white w-1/4'>
            <Text
              classes=' !font-medium !text-black'
              kind='content'
              title='Status'
            />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white !rounded-r-2xl md:!w-[123px]'>
            <Box className='flex justify-center items-center pr-2'>
              <Box className='md:!w-[123px] !h-8 !min-w-fit !bg-transparent' />
            </Box>
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        <TableRow className='h-2' />
        {data.map((item: any) => (
          <TableRow
            className='!h-[70px] cursor-pointer'
            sx={{ '& > *': { borderBottom: 'unset' } }}
            key={item.id}
          >
            <TableCell className='!px-4 !py-0'>
              <Text
                title={item.product}
                kind='content'
                classes='!text-gray-800'
              />
            </TableCell>
            <TableCell className='!px-[3px] !py-0'>
              <Text
                title={item.devices}
                kind='content'
                classes='!text-gray-800'
              />
            </TableCell>
            <TableCell className='!px-[3px] !py-0'>
              <Box className='flex flex-row rounded-2xl'>
                <Box
                  sx={{
                    backgroundColor: `${getColor(item.status)}20`,
                  }}
                  className='rounded-full flex items-center gap-2.5 px-2 py-1'
                >
                  <Box
                    sx={{
                      backgroundColor: getColor(item.status),
                    }}
                    className='w-2 h-2 rounded-full'
                  />
                  {item.status}
                </Box>
              </Box>
            </TableCell>
            <TableCell className='!px-0 !py-0'>
              <Box className='flex flex-row justify-center'>
                <CommonButtonBase
                  title={item.buttonText}
                  kind='dark'
                  classes='!text-sm px-4'
                  onAction={item.onClick}
                />
              </Box>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default BitDefenderTable;
