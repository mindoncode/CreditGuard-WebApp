import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { CommonButton, Text } from '../../../../components';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import { ICONS } from '../../../../utils';
import MonitorPersonalInformationTableRow from './MonitorPersonalInformationTableRow';

function MonitorPersonalInformationTable({ data, edit }: any) {
  const navigate = useNavigate();
  return (
    <Box>
      <Table aria-label='simple table'>
        <TableHead className='!p-2'>
          <TableRow className='hidden md:flex  !h-[45px] '>
            <TableCell
              className={`!py-0 !border-none !bg-white !rounded-l-2xl ${!edit ? 'md:!w-1/2' : '!w-1/2'}`}
            >
              <Text
                classes='!font-medium !text-black'
                kind='content'
                title='Type'
              />
            </TableCell>
            <TableCell className='!px-2  !h-[45px] md:!w-full !items-center !py-0 !border-none !bg-white'>
              <Text
                classes='!font-medium !text-black !hidden md:!flex'
                kind='content'
                title='Your Data'
              />
              <Text
                classes='!font-medium !text-black !flex md:!hidden'
                kind='content'
                title=''
              />
            </TableCell>
            <TableCell className='!px-0 !py-0 !border-none  !bg-white !rounded-r-2xl'>
              <Box className=' justify-center items-center pr-2 hidden md:flex'>
                {!edit ? (
                  <Box className='!w-[68px] !h-8 !min-w-fit !bg-transparent' />
                ) : (
                  <CommonButton
                    icon={ICONS.edit}
                    iconClasses='w-4 h-4'
                    classes='!w-8 !h-8 flex justify-center items-center !min-w-fit !rounded-lg'
                    kind='dark'
                    onAction={() => {
                      navigate(PATH_DASHBOARD.general.accountSettings);
                    }}
                  />
                )}
              </Box>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody className=''>
          <TableRow className='h-2' />
          {data.map((row: any, index: number) => (
            <MonitorPersonalInformationTableRow
              key={`${`key${index}`}`}
              row={row}
              edit={edit}
            />
          ))}
        </TableBody>
      </Table>
      {data.length === 0 && (
        <Box className='flex items-center justify-center !pb-10 pt-6'>
          <Text
            title='No Monitoring information available'
            kind='caption'
            classes='!text-gray-500 hidden md:flex'
          />
        </Box>
      )}
    </Box>
  );
}

export default MonitorPersonalInformationTable;
