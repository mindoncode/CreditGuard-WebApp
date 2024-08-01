import { TableCell, TableRow } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { COLORS } from '../../../../../utils';

const CreditReportInquiresTableRowPropTypes = {
  row: PropTypes.any.isRequired,
};
type Props =
  | InferProps<typeof CreditReportInquiresTableRowPropTypes>
  | AnyObject;

function CreditReportInquiresTableRow(props: Props) {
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
        className='!py-[14px] !border-none !rounded-l-2xl !align-top'
      >
        <Text title={`${row.option}`} kind='tableComment' classes='' />
      </TableCell>
      <TableCell align='left' className='!py-[14px] !border-none !align-top'>
        {Array.isArray(row.data.typeOfBusiness) &&
          row.data.typeOfBusiness.map((item: any) => (
            <Text title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.typeOfBusiness === 'string' && (
          <Text title={`${row.data.typeOfBusiness}`} kind='tableComment' />
        )}
        {typeof row.data.typeOfBusiness === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
      <TableCell align='left' className='!py-[14px] !border-none !align-top'>
        {Array.isArray(row.data.dateOfInquiry) &&
          row.data.dateOfInquiry.map((item: any) => (
            <Text title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.dateOfInquiry === 'string' && (
          <Text title={`${row.data.dateOfInquiry}`} kind='tableComment' />
        )}
        {typeof row.data.dateOfInquiry === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
      <TableCell
        align='left'
        className='!py-[14px] !border-none !rounded-r-2xl !align-top'
      >
        {Array.isArray(row.data.CreditBureau) &&
          row.data.CreditBureau.map((item: any) => (
            <Text title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.CreditBureau === 'string' && (
          <Text title={`${row.data.CreditBureau}`} kind='tableComment' />
        )}
        {typeof row.data.CreditBureau === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
    </TableRow>
  );
}

export default CreditReportInquiresTableRow;
