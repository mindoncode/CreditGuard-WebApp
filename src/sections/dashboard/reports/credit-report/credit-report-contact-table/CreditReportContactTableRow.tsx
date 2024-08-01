import { TableCell, TableRow } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { COLORS } from '../../../../../utils';

const CreditReportContactTableRowPropTypes = {
  row: PropTypes.any.isRequired,
};
type Props =
  | InferProps<typeof CreditReportContactTableRowPropTypes>
  | AnyObject;

function CreditReportContactTableRow(props: Props) {
  const { row } = props;

  return (
    <TableRow
      sx={{
        '&:last-child td, &:last-child th': { border: 0 },
        '&:nth-of-type(even)': {
          backgroundColor: COLORS.gray3,
        },
      }}
    >
      <TableCell
        component='th'
        scope='row'
        className='!py-[14px] !border-none !rounded-l-2xl !flex'
      >
        <Text title={`${row.option}`} kind='tableComment' classes='' />
      </TableCell>
      <TableCell align='left' className='!py-[14px] !border-none'>
        {Array.isArray(row.data.Address) &&
          row.data.Address.map((item: any) => (
            <Text key={item} title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.Address === 'string' && (
          <Text title={`${row.data.Address}`} kind='tableComment' />
        )}
        {typeof row.data.Address === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
      <TableCell align='left' className='!py-[14px] !border-none !align-top'>
        {Array.isArray(row.data.phoneNumber) &&
          row.data.phoneNumber.map((item: any) => (
            <Text key={item} title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.phoneNumber === 'string' && (
          <Text title={`${row.data.phoneNumber}`} kind='tableComment' />
        )}
        {typeof row.data.phoneNumber === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
    </TableRow>
  );
}

export default CreditReportContactTableRow;
