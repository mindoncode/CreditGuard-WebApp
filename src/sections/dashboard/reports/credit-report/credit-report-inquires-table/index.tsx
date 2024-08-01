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
import CreditReportInquiresTableRow from './CreditReportInquiresTableRow';

const CreditReportInquiresTablePropTypes = {
  data: PropTypes.array.isRequired,
};
type Props = InferProps<typeof CreditReportInquiresTablePropTypes> | AnyObject;

function CreditReportInquiresTable(props: Props) {
  const { data } = props;

  return (
    <Table aria-label='simple table'>
      <TableHead className=''>
        <TableRow className='hidden md:block bg-white !h-[48px] '>
          <TableCell className=' !py-0 !border-none !bg-white  !rounded-l-2xl w-1/4'>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Creditor Name'
            />
            <Text classes='block md:hidden !text-xs' title='Creditor Name' />
          </TableCell>
          <TableCell className=' !py-0 !border-none !bg-white w-1/4 border-white  '>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Type of Business'
            />
            <Text classes='block md:hidden !text-xs' title='Type of Business' />
          </TableCell>
          <TableCell className=' !py-0  !border-none !bg-white w-1/4 border-white'>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Date of inquiry'
            />
            <Text classes='block md:hidden !text-xs' title='Date of inquiry' />
          </TableCell>
          <TableCell className=' !py-0  !rounded-r-2  !!border-none !bg-white w-1/4 !border-white'>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Credit Bureau'
            />
            <Text classes='block md:hidden !text-xs' title='Credit Bureau' />
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        {data.map((row: any) => (
          <CreditReportInquiresTableRow key={row.id} row={row} />
        ))}
      </TableBody>
    </Table>
  );
}

export default CreditReportInquiresTable;
