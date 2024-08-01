import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import CreditReportTableRow from './CreditReportTableRow';

const CreditReportTablePropTypes = {
  data: PropTypes.array.isRequired,
};
type Props = InferProps<typeof CreditReportTablePropTypes> | AnyObject;

function CreditReportTable(props: Props) {
  const { data } = props;

  return (
    <Table aria-label='simple table'>
      <TableHead className=''>
        <TableRow className='hidden md:block bg-white md:!h-[48px] !h-[41px]'>
          <TableCell className='!px-0 !py-0 !border-none  !rounded-l-2xl md:min-w-[233px] !bg-white'>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title=''
            />
            <Text classes='block md:hidden !text-xs' title='' />
          </TableCell>
          <TableCell className='md:!px-4 !px-2 !py-0  !bg-chart-blue !text-white border-r md:w-1/3 w-1/4  border-white'>
            <Text
              classes='hidden md:block !font-semibold !mt-[1px]'
              kind='comment'
              title='TransUnion'
            />
            <Text classes='block md:hidden !text-xs' title='TransUnion' />
          </TableCell>
          <TableCell className='md:!px-4 !px-2 !py-0   !bg-chart-pink !text-white  border-r md:w-1/3 w-1/4  border-white'>
            <Text
              classes='hidden md:block !font-semibold !mt-[1px]'
              kind='comment'
              title='Experian'
            />
            <Text classes='block md:hidden !text-xs' title='Experian' />
          </TableCell>
          <TableCell className='md:!px-4 !px-2 !py-0  !rounded-r-2xl !bg-chart-red !text-white  !border-r md:w-1/3 w-1/4  !border-white'>
            <Text
              classes='hidden md:block !font-semibold !mt-[1px]'
              kind='comment'
              title='Equifax'
            />
            <Text classes='block md:hidden !text-xs' title='Equifax' />
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        {data.map((row: any, index: number) => (
          <CreditReportTableRow key={`${row.option + index}`} row={row} />
        ))}
      </TableBody>
    </Table>
  );
}

export default CreditReportTable;
