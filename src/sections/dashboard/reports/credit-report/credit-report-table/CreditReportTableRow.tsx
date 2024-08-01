import { TableCell, TableRow } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { COLORS } from '../../../../../utils';

const CreditReportTableRowPropTypes = {
  row: PropTypes.any.isRequired,
};
type Props = InferProps<typeof CreditReportTableRowPropTypes> | AnyObject;

function CreditReportTableRow(props: Props) {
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
        className=' md:!px-4 md:!py-3.5 !px-2 !border-none !rounded-l-2xl !flex !align-top'
      >
        <Text
          title={`${row.option}:`}
          kind='tableComment'
          classes='!font-semibold'
        />
      </TableCell>
      <TableCell
        align='left'
        className='md:!px-4 md:!py-3.5 !px-2 !border-none !align-top'
      >
        {Array.isArray(row.data.transUnion) &&
          row.data.transUnion.map((item: any) => (
            <Text key={item} title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.transUnion === 'string' && (
          <Text title={`${row.data.transUnion}`} kind='tableComment' />
        )}
        {typeof row.data.transUnion === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
      <TableCell
        align='left'
        className='md:!px-4 md:!py-3.5 !px-2 !border-none !align-top'
      >
        {Array.isArray(row.data.experian) &&
          row.data.experian.map((item: any) => (
            <Text key={item} title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.experian === 'string' && (
          <Text title={`${row.data.experian}`} kind='tableComment' />
        )}
        {typeof row.data.experian === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
      <TableCell
        align='left'
        className='md:!px-4 md:!py-3.5 !px-2 !border-none !rounded-r-2xl !align-top'
      >
        {Array.isArray(row.data.equifax) &&
          row.data.equifax.map((item: any) => (
            <Text key={item} title={`${item}`} kind='tableComment' />
          ))}
        {typeof row.data.equifax === 'string' && (
          <Text title={`${row.data.equifax}`} kind='tableComment' />
        )}
        {typeof row.data.equifax === 'undefined' && (
          <Text title='-' kind='tableComment' />
        )}
      </TableCell>
    </TableRow>
  );
}

export default CreditReportTableRow;
