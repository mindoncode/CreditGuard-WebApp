import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { getBgColor } from '../../../../../utils/colors';

const TableCellPropTypes = {
  data: PropTypes.any.isRequired,
  bgColor: PropTypes.string,
};
type Props = InferProps<typeof TableCellPropTypes> | AnyObject;

function TableCell(props: Props) {
  const { data, bgColor = '' } = props;

  return (
    <Box
      className={`
        !px-2 !py-[6px] w-full border-l
        ${bgColor === 'custom' ? `${getBgColor(data)} !text-white` : '!bg-white'}
      `}
    >
      <Text
        title={data === 0 ? 'OK' : data}
        classes='!text-xs !font-semibold'
      />
    </Box>
  );
}

export default TableCell;
