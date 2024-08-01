import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React from 'react';

import Text from './Text';

type TResoultionItem = {
  id: number;
  status: string;
  color: string;
  transUnion: number;
  experian: number;
  equifax: number;
};

type Props = {
  data: TResoultionItem[];
};

function ResolutionTable({ data }: Props) {
  return (
    <Table aria-label='simple table'>
      <TableHead>
        <TableRow className='hidden md:block !bg-white !h-[45px]'>
          <TableCell className='!px-4 !py-2 !border-none !rounded-l-2xl !bg-white !font-medium'>
            <Text
              kind='content'
              classes='!font-medium !text-gray-800'
              title='Status'
            />
          </TableCell>
          <TableCell className='!px-0 !py-2 !border-none !font-medium !bg-white'>
            <Text
              kind='content'
              classes='hidden md:block !font-medium !text-gray-800'
              title='TransUnion'
            />
            <Text kind='content' classes='block md:hidden' title='TRU' />
          </TableCell>
          <TableCell className='!px-0 !py-2 !border-none !font-medium !bg-white'>
            <Text
              classes='hidden md:block !text-gray-800  !font-medium'
              title='Experian'
              kind='content'
            />
            <Text
              classes='block md:hidden !text-gray-800 !font-medium'
              title='EXP'
              kind='content'
            />
          </TableCell>
          <TableCell className='!px-0 !py-2 !border-none !font-medium !bg-white !rounded-r-2xl'>
            <Text
              classes='hidden md:block !text-gray-800 !font-medium'
              title='Equifax'
              kind='content'
            />
            <Text
              classes='block md:hidden !text-gray-800 !font-medium'
              title='EQ'
              kind='content'
            />
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row, index) => (
          <TableRow key={row.id}>
            <TableCell
              className={`!p-2 h-12 !border-none !flex items-center ${index === 0 && 'mt-2'}`}
            >
              <Box
                className='flex flex-row items-center h-7 gap-2.5 px-2 py-1 rounded-2xl'
                sx={{ bgcolor: `${row.color}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: row.color }}
                />
                {row.status}
              </Box>
            </TableCell>
            <TableCell className='!p-2 h-12 !border-none' align='left'>
              {row.transUnion}
            </TableCell>
            <TableCell className='!p-2 h-12 !border-none' align='left'>
              {row.experian}
            </TableCell>
            <TableCell className='!p-2 h-12 !border-none' align='left'>
              {row.equifax}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default ResolutionTable;
