import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import { CommonButton, Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { ICONS } from '../../../../../utils';
import AccountTableRow from './aiResolutionTableRow';

const AIDisputeResolutionTablePropTypes = {
  data: PropTypes.array.isRequired,
  createDisputeStatus: PropTypes.bool,
  onChangeTableData: PropTypes.func,
  handleUpdateTableRowData: PropTypes.func,
};
type Props = InferProps<typeof AIDisputeResolutionTablePropTypes> | AnyObject;

function AIDisputeResolutionTable(props: Props) {
  const {
    createDisputeStatus,
    data,
    onChangeTableData,
    handleUpdateTableRowData,
  } = props;
  const [allOpen, setAllOpen] = useState<boolean>(false);

  const handleAll = () => {
    setAllOpen(!allOpen);
  };

  return (
    <Table aria-label='simple table'>
      <TableHead className=''>
        <TableRow className='hidden md:flex  !h-[45px] '>
          <TableCell className='!px-0 !py-0 !border-none !bg-white !rounded-l-2xl w-1/4' />
          <TableCell className=' !py-0 !border-none !bg-white w-1/4'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='TransUnion'
            />
            <Text classes='block md:hidden' title='TRU' />
          </TableCell>
          <TableCell className=' !py-0 !border-none !bg-white w-1/4'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Experian'
            />
            <Text classes='block md:hidden' title='EXP' />
          </TableCell>
          <TableCell className=' !py-0 !border-non !bg-white w-1/4'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Equifax'
            />
            <Text classes='block md:hidden' title='EQ' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white !rounded-r-2xl'>
            <Box className='flex justify-center items-center !w-20'>
              <CommonButton
                icon={allOpen ? ICONS.minusWhiteIcon : ICONS.plusWhiteIcon}
                kind='dark'
                iconClasses={`w-4 ${allOpen ? 'h-[1.5px]' : 'h-4'}`}
                classes={`!w-8 !min-w-8 !h-8 md:!ml-[11px] !rounded-md ${allOpen && '!bg-red-500'}`}
                onAction={() => handleAll()}
              />
            </Box>
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        <TableRow className='h-2' />
        {data.map((row: any, index: number) => (
          <AccountTableRow
            rowIndex={index}
            key={row.id}
            row={row}
            allOpen={allOpen}
            createDisputeStatus={createDisputeStatus}
            onChangeRowData={onChangeTableData}
            handleUpdateTableRowData={handleUpdateTableRowData}
          />
        ))}
      </TableBody>
    </Table>
  );
}

export default AIDisputeResolutionTable;
