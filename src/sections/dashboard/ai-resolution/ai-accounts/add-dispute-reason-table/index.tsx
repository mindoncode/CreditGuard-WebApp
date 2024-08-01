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
import AddDisputeReasonTableRow from './addDisputeReasonTableRow';

const AddDisputeReasonTablePropTypes = {
  data: PropTypes.array.isRequired,
  onChangeDisputeReasonTableData: PropTypes.func.isRequired,
  onDeleteDisputeReasonTableData: PropTypes.func.isRequired,
};
type Props = InferProps<typeof AddDisputeReasonTablePropTypes> | AnyObject;

function AddDisputeReasonTable(props: Props) {
  const {
    data,
    onChangeDisputeReasonTableData,
    onDeleteDisputeReasonTableData,
  } = props;
  const [allOpen, setAllOpen] = useState<boolean>(false);

  const handleAll = () => {
    setAllOpen(!allOpen);
  };

  return (
    <Table aria-label='simple table'>
      <TableHead className=''>
        <TableRow className='hidden md:block bg-white !h-[45px] '>
          <TableCell className='!px-0 !py-0 !border-none !bg-white !rounded-l-2xl w-1/5' />
          <TableCell className=' !py-0 !border-none !bg-white  w-1/5'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='TransUnion'
            />
            <Text classes='block md:hidden' title='TRU' />
          </TableCell>
          <TableCell className=' !py-0 !border-none !bg-white  w-1/5'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='Experian'
            />
            <Text classes='block md:hidden' title='EXP' />
          </TableCell>
          <TableCell className=' !py-0 !border-none !bg-white w-1/5'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='Equifax'
            />
            <Text classes='block md:hidden' title='EQ' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white w-1/5' />
          <TableCell className='!px-0 !py-0 !border-none !bg-white'>
            <Box className='!w-20' />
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

      <TableBody>
        <TableRow className='h-2' />
        {data.map((row: any) => (
          <AddDisputeReasonTableRow
            key={row.id}
            allOpen={allOpen}
            row={row}
            onChangeDisputeReasonTableData={onChangeDisputeReasonTableData}
            onDeleteDisputeReasonTableData={onDeleteDisputeReasonTableData}
          />
        ))}
      </TableBody>
    </Table>
  );
}

export default AddDisputeReasonTable;
