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
import DisputeRoundsTableRow from './DisputeRoundsTableRow';

const DisputeRoundsTablePropTypes = {
  data: PropTypes.any.isRequired,
};
type Props = InferProps<typeof DisputeRoundsTablePropTypes> | AnyObject;

function DisputeRoundsTable(props: Props) {
  const { data } = props;
  const [allOpen, setAllOpen] = useState<boolean>(false);

  const handleAll = () => {
    setAllOpen(!allOpen);
  };

  return (
    <Table aria-label='simple table'>
      <TableHead className=''>
        <TableRow className='hidden md:block bg-white !h-[45px] '>
          <TableCell className='!pl-4 !py-0 !border-none !bg-white !text-black !rounded-l-2xl w-1/5'>
            Round
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none !bg-white  w-1/5'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='Date'
            />
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none !bg-white  w-1/5'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='TransUnion'
            />
            <Text classes='block md:hidden' title='TRU' />
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none !bg-white  w-1/5'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='Experian'
            />
            <Text classes='block md:hidden' title='EXP' />
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none w-1/5 !bg-white'>
            <Text
              classes='hidden md:block !font-semibold !text-black'
              kind='content'
              title='Equifax'
            />
            <Text classes='block md:hidden' title='EQ' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !rounded-r-2xl !bg-white'>
            <Box className='flex justify-center items-center !w-20'>
              <CommonButton
                icon={allOpen ? ICONS.minusWhiteIcon : ICONS.plusWhiteIcon}
                kind='dark'
                iconClasses={`w-4 ${allOpen ? 'h-[1.5px]' : 'h-4'}`}
                classes={`!w-8 !min-w-8 !h-8 !rounded-md ${allOpen && '!bg-red-500'}`}
                onAction={() => handleAll()}
              />
            </Box>
          </TableCell>
        </TableRow>
        <TableRow className='h-2' />
      </TableHead>

      <TableBody className=''>
        {data.map((row: any) => (
          <DisputeRoundsTableRow key={row.id} row={row} allOpen={allOpen} />
        ))}
      </TableBody>
    </Table>
  );
}

export default DisputeRoundsTable;
