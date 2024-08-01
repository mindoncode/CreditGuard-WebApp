import { Box, TableCell, TableRow } from '@mui/material';
import React, { useState } from 'react';
import { connect } from 'react-redux';

import { IconButton } from '../../../../components';
import { createProtectionThunk } from '../../../../redux/protection/thunk';
import { ICONS } from '../../../../utils';

function MonitorPersonalInformationTableRow(props: any) {
  const { row, edit, createProtection, protection } = props;

  const [loading, setLoading] = useState(false);

  const onDelete = async (data: string, dataField: string) => {
    setLoading(true);
    try {
      const protectionData = {
        ...protection.data,
        [dataField]: (protection.data?.[dataField] || []).filter(
          (_data: any) => _data !== data,
        ),
      };
      await createProtection(protectionData);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  return (
    <TableRow
      className='!h-12 cursor-pointer'
      sx={{ '& > *': { borderBottom: 'unset' } }}
    >
      <TableCell className='!px-0 md:!px-2 !py-0'>{row.option}</TableCell>
      {edit ? (
        <TableCell className='!px-0 md:!px-[3px] !py-0'>
          {row.content.length > 40
            ? `${row.content.slice(0, 30)}...`
            : row.content}
        </TableCell>
      ) : (
        <TableCell className='!px-0 md:!px-[3px] !py-0'>
          {row.content.length > 30
            ? `${row.content.slice(0, 25)}...`
            : row.content}
        </TableCell>
      )}
      {!edit && (
        <TableCell className='!px-0 !py-0 !min-w-14'>
          <Box className='flex flex-row justify-between sm:justify-around md:justify-between'>
            <IconButton
              icon={ICONS.trashIcon}
              iconClasses='w-6 h-6'
              disabled={loading}
              onAction={() => {
                onDelete(row.content, row.field);
              }}
            />
            {/* TODO: Add edit option for monitoring items */}
            {/* <IconButton icon={ICONS.editDarkICon} iconClasses='w-6 h-6' /> */}
          </Box>
        </TableCell>
      )}
    </TableRow>
  );
}

export default connect(({ protection }) => ({ protection }), {
  createProtection: createProtectionThunk,
})(MonitorPersonalInformationTableRow);
