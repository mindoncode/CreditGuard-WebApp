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
import CreditReportContactTableRow from './CreditReportContactTableRow';

const CreditReportContactTablePropTypes = {
  data: PropTypes.array.isRequired,
};
type Props = InferProps<typeof CreditReportContactTablePropTypes> | AnyObject;

function CreditReportContactTable(props: Props) {
  const { data } = props;

  return (
    <Table aria-label='simple table'>
      <TableHead className=''>
        <TableRow className='hidden md:block bg-white !h-[48px] '>
          <TableCell className=' !py-0 !border-none  !rounded-l-2xl w-1/3 !bg-white'>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Creditor Name'
            />
            <Text classes='block md:hidden !text-xs' title='Creditor Name' />
          </TableCell>
          <TableCell className=' !py-0 !border-none w-1/3 border-white !bg-white '>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Address'
            />
            <Text classes='block md:hidden !text-xs' title='Address' />
          </TableCell>
          <TableCell className=' !py-0  !rounded-r-2  !!border-none w-1/3 !bg-white !border-white'>
            <Text
              classes='hidden md:block !font-semibold'
              kind='comment'
              title='Phone Number'
            />
            <Text classes='block md:hidden !text-xs' title='Phone Number' />
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        {data.map((row: any) => (
          <CreditReportContactTableRow key={row.id} row={row} />
        ))}
      </TableBody>
    </Table>
  );
}

export default CreditReportContactTable;
