import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../../components';
import { AnyObject } from '../../../../types';
import MonitoringTableRow from './MonitoringTableRow';

const MonitoringTablePropTypes = {
  data: PropTypes.any.isRequired,
  type: PropTypes.string,
};

type Props = InferProps<typeof MonitoringTablePropTypes> | AnyObject;

function MonitoringTable(props: Props) {
  const { data, type } = props;
  return (
    <Box>
      <Table aria-label='simple table'>
        <TableHead className=''>
          <TableRow className='hidden md:flex  !h-[45px] '>
            <TableCell className='!py-0 !border-none !bg-white !rounded-l-2xl !w-1/3'>
              <Text
                classes='!font-medium !text-black'
                kind='content'
                title={`${type ? 'Date' : 'Alert Date'}`}
              />
            </TableCell>
            <TableCell className=' !py-0 !border-none !bg-white !w-1/3'>
              <Text
                classes='!hidden md:!block !font-medium !text-black'
                kind='content'
                title={`${type ? 'Reported activity' : 'Alert Type'}`}
              />
              <Text
                classes='md:!hidden !font-medium !text-black'
                kind='content'
                title={`${type ? 'Activity' : 'Alert Type'}`}
              />
            </TableCell>
            <TableCell className=' !py-0 !border-none !bg-white !rounded-r-2xl !w-1/3'>
              <Text
                classes='!font-medium !text-black'
                kind='content'
                title={`${type ? 'Bureau' : 'Source'}`}
              />
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody className=''>
          <TableRow className='h-2' />
          {data.map((row: any) => (
            <MonitoringTableRow key={row.id} row={row} />
          ))}
        </TableBody>
      </Table>

      {data.length === 0 && (
        <Box className='flex items-center justify-center !pb-10 pt-6'>
          <Text
            title='No Alerts at the Moment'
            kind='caption'
            classes='!text-gray-500 hidden md:flex'
          />
        </Box>
      )}
    </Box>
  );
}

export default MonitoringTable;
