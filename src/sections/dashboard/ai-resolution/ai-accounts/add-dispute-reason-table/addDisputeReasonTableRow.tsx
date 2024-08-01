import {
  Box,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { Fragment, useEffect, useState } from 'react';

import {
  CommonButton,
  IconTableButton,
  Image,
  Text,
} from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { ICONS } from '../../../../../utils';
import { getColor } from '../../../../../utils/colors';
import AddDisputeResonInformation from './addDisputeResonInformation';

const AddDisputeReasonTableRowPropTypes = {
  row: PropTypes.any.isRequired,
  allOpen: PropTypes.bool.isRequired,
  onChangeDisputeReasonTableData: PropTypes.func,
  onDeleteDisputeReasonTableData: PropTypes.func,
};
type Props = InferProps<typeof AddDisputeReasonTableRowPropTypes> | AnyObject;

function AddDisputeReasonTableRow(props: Props) {
  const {
    row,
    onChangeDisputeReasonTableData,
    onDeleteDisputeReasonTableData,
    allOpen,
  } = props;
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState<boolean>(false);

  const handleOpen = () => {
    setOpen(!open);
  };
  const handleRemove = () => {
    onDeleteDisputeReasonTableData(row.id, false, '');
  };

  useEffect(() => {
    if (allOpen) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [allOpen]);

  const handleAddDisputeReasonModal = () => {
    setVisible(true);
  };

  const handleAddDisputeReason = (reason: any) => {
    onChangeDisputeReasonTableData(row.id, reason);
  };

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <>
      <TableRow
        className='h-[70px] !border-t !border-gray-50'
        sx={{ '& > *': { borderBottom: 'unset' } }}
      >
        <TableCell
          className={` !pl-4 h-12  !border-none ${open ? '!bg-gray-3 !rounded-tl-[18px]' : '!border-bottom-none'} `}
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row  gap-3'>
              <Image source={row.icon} classes='w-6 h-6' />
              <Box className='flex flex-col gap-1'>
                <Text
                  title={row.type}
                  kind='content'
                  classes='!font-semibold'
                />
                <Text
                  title={row.spensor}
                  kind='content'
                  classes='text-gray500'
                />
              </Box>
            </Box>
          </Box>
        </TableCell>

        <TableCell
          className={` h-12  !border-none ${open ? '!bg-gray-3 ' : '!border-bottom-none'}`}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{
                  backgroundColor: !row.selected.transUnion
                    ? ''
                    : `${getColor(row.status.transUnion)}20`,
                }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{
                    backgroundColor: !row.selected.transUnion
                      ? ''
                      : getColor(row.status.transUnion),
                  }}
                />
                {!row.selected.transUnion ? '-' : row.status.transUnion}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={` h-12  !border-none ${open ? '!bg-gray-3 ' : '!border-bottom-none'}`}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{
                  backgroundColor: !row.selected.experian
                    ? ''
                    : `${getColor(row.status.experian)}20`,
                }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{
                    backgroundColor: !row.selected.experian
                      ? ''
                      : getColor(row.status.experian),
                  }}
                />
                {!row.selected.experian ? '-' : row.status.experian}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={` h-12 !border-none ${open ? '!bg-gray-3 ' : '!border-bottom-none'} `}
          align='left'
        >
          <Box className='flex flex-row'>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{
                  backgroundColor: !row.selected.equifax
                    ? ''
                    : `${getColor(row.status.equifax)}20`,
                }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{
                    backgroundColor: !row.selected.equifax
                      ? ''
                      : getColor(row.status.equifax),
                  }}
                />
                {!row.selected.equifax ? '-' : row.status.equifax}
              </Box>
            </Box>
          </Box>
        </TableCell>

        <TableCell
          className={`!px-0 h-12 !border-none ${open ? '!bg-gray-3 ' : '!border-bottom-none'} !w-full `}
          align='left'
        >
          <CommonButton
            title={`${row.reason.title ? 'View/Edit Dispute Reason' : 'Add Dispute Reason'}`}
            kind=''
            suffix={
              row.reason.title
                ? ICONS.checkCircleGreenIcon
                : ICONS.exclamationCircleIcon
            }
            suffixClasses='w-[13px] h-[13px]'
            classes={` !text-gray-500 hover:!bg-gray-100 flex flex-row gap-2 !p-0 ${open ? '!bg-[#E7E7E7]' : '!bg-gray-3'}`}
            onAction={() => handleAddDisputeReasonModal()}
          />
        </TableCell>

        <TableCell
          className={`!border-none ${open ? '!bg-gray-3 ' : '!border-bottom-none'} !pr-0 !py-0 border-gray-50`}
        >
          <Box className='flex flex-row'>
            <IconTableButton
              icon={ICONS.trashIcon}
              kind='gray'
              iconClasses='w-6  h-6'
              classes={`!w-[52px] !min-w-[52px] !h-[52px] !text-gray-900 !bg-transparent `}
              onAction={() => handleRemove()}
            />
          </Box>
        </TableCell>

        <TableCell
          className={`!border-none ${open ? '!bg-gray-3 !rounded-tr-[18px]' : '!border-bottom-none'} !pr-0 !px-5 !py-0 border-gray-50 `}
        >
          <IconTableButton
            icon={open ? ICONS.minusWhiteIcon : ICONS.plusDarkIcon}
            hoverIcon={open ? ICONS.minusWhiteIcon : ICONS.plusWhiteIcon}
            iconClasses={`w-4 ${open ? 'h-[2px]' : 'h-4'}`}
            classes={`!w-[52px] !min-w-[52px] !h-[52px] !text-gray-900 ${open ? '!bg-red-500' : '!bg-white'}  hover:!text-white !rounded-2xl ${open && '!bg-red-500'}`}
            onAction={() => handleOpen()}
          />
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell style={{ padding: 0, borderBottom: 0 }} colSpan={12}>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Table size='small' aria-label='purchases'>
              <TableHead className='!border-t !border-gray-50'>
                <TableRow className='hidden md:block bg-white !h-0'>
                  <TableCell className='!px-0 !py-0 !border-none !rounded-l-2xl w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-none !rounded-l-2xl w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-none !rounded-l-2xl w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-none !rounded-l-2xl w-1/4' />
                </TableRow>
              </TableHead>
              <TableBody className='!border-t !border-gray-50'>
                {row.details.length > 0 &&
                  row.details.map((detailRow: any, index: number) => (
                    <TableRow key={`${`key${index}`}`}>
                      <TableCell
                        className={`!px-4 !py-[6px] h-12 !border-none !font-semibold ${open && '!bg-gray-3'}`}
                      >
                        {detailRow.option} :
                      </TableCell>
                      <TableCell
                        className={`!px-[5px] !py-[6px] h-12 !border-none ${open && '!bg-gray-3'}`}
                      >
                        {detailRow.data.transUnion}
                      </TableCell>
                      <TableCell
                        className={`!px-[5px] !py-[6px] h-12 !border-none ${open && '!bg-gray-3'}`}
                      >
                        {detailRow.data.experian}
                      </TableCell>
                      <TableCell
                        className={`!px-[5px] !py-[6px] h-12 !border-none ${open && '!bg-gray-3'}`}
                      >
                        {detailRow.data.equifax}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
            <Box className={`${open && '!bg-gray-3 rounded-b-[18px]'}`}>
              <Box className='flex justify-end !py-2'>
                <CommonButton
                  title='Preview'
                  kind='dark'
                  classes='!w-fit !px-6 !py-[14px]'
                  onAction={() => {}}
                />
              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>

      <AddDisputeResonInformation
        visible={visible}
        onClose={handleClose}
        onAction={handleAddDisputeReason}
      />
    </>
  );
}

export default AddDisputeReasonTableRow;
