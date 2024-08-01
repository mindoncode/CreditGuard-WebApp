import {
  Box,
  Checkbox,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';

import { IconTableButton, Image, Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { ICONS } from '../../../../../utils';
import { getColor } from '../../../../../utils/colors';

const AccountTableRowPropTypes = {
  rowIndex: PropTypes.any.isRequired,
  row: PropTypes.any.isRequired,
  allOpen: PropTypes.bool.isRequired,
  createDisputeStatus: PropTypes.bool,
  onChangeRowData: PropTypes.func,
};
type Props = InferProps<typeof AccountTableRowPropTypes> | AnyObject;

const AccountTableRow = React.memo((props: Props) => {
  const {
    rowIndex,
    row,
    createDisputeStatus,
    onChangeRowData = () => {},
    allOpen,
  } = props;
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
  };

  useEffect(() => {
    if (allOpen) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [allOpen]);

  const handleChangeRowData = (e: any, option: string) => {
    onChangeRowData(rowIndex, e.target.checked, option);
  };

  const handleMouseOver = () => {
    setHover(true);
  };

  const handleMouseLeave = () => {
    setHover(false);
  };

  return (
    <>
      <TableRow
        className='h-[70px] !border-t !border-gray-50'
        onMouseOver={handleMouseOver}
        onMouseLeave={handleMouseLeave}
        sx={{ '& > *': { borderBottom: 'unset' }, cursor: 'pointer' }}
      >
        <TableCell
          className={`
            !pl-4 h-12 
            ${hover && !open && '!bg-[#EEEEEE] rounded-l-2xl'}
            ${row.enable && open && '!bg-[#ECF1E7] border-y  !border-gray-50 !rounded-tl-[18px]'}
            ${row.enable && !open && '!bg-[#ECF1E7] border-y  !border-gray-50 !rounded-l-[18px]'}
            ${!row.enable && open ? '!bg-gray-3 !rounded-tl-[18px]' : '!border-bottom-none'}
          `}
        >
          <Box className='flex flex-row gap-2'>
            <Box boxShadow={6} className='!w-fit !h-fit rounded-lg'>
              {createDisputeStatus && (
                <Checkbox
                  className='!p-0 '
                  icon={
                    <Image
                      source={ICONS.unCheckBox}
                      classes='!w-[25.5px] !h-[25.5px]'
                    />
                  }
                  checkedIcon={
                    <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                  }
                  value={row.enable}
                  checked={row.enable}
                  name={row.type}
                  onChange={(e) => {
                    onChangeRowData(rowIndex, e.target.checked);
                  }}
                />
              )}
            </Box>
            <Box className='flex flex-row  gap-2'>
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
                  classes='!text-xs !text-gray-500'
                />
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={` h-12  
            ${row.enable && '!bg-[#ECF1E7] border-y !border-gray-50'}
            ${hover && '!bg-[#EEEEEE]'}
            ${!row.enable && open ? '!bg-gray-3' : '!border-bottom-none'}
          `}
        >
          <Box className='flex flex-row gap-2'>
            <Box boxShadow={6} className='!w-fit !h-fit rounded-lg'>
              {row.enable && (
                <Checkbox
                  className='!p-0'
                  icon={
                    <Image
                      source={ICONS.unCheckBox}
                      classes='!w-[25.5px] !h-[25.5px]'
                    />
                  }
                  checkedIcon={
                    <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                  }
                  value={row.selected.transUnion}
                  checked={row.selected.transUnion}
                  name={row.type}
                  disabled={row.disableBureauDispute.transUnion}
                  onChange={(e) => {
                    handleChangeRowData(e, 'transUnion');
                  }}
                />
              )}
            </Box>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{ backgroundColor: `${getColor(row.status.transUnion)}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: getColor(row.status.transUnion) }}
                />
                {row.status.transUnion}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={` h-12  
            ${hover && '!bg-[#EEEEEE]'}
            ${row.enable && '!bg-[#ECF1E7] border-y !border-gray-50'}
            ${!row.enable && open ? '!bg-gray-3' : '!border-bottom-none'}
          `}
        >
          <Box className='flex flex-row gap-2'>
            <Box boxShadow={6} className='!w-fit !h-fit rounded-lg'>
              {row.enable && (
                <Checkbox
                  className='!p-0'
                  icon={
                    <Image
                      source={ICONS.unCheckBox}
                      classes='!w-[25.5px] !h-[25.5px]'
                    />
                  }
                  checkedIcon={
                    <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                  }
                  value={row.selected.experian}
                  checked={row.selected.experian}
                  onChange={(e) => handleChangeRowData(e, 'experian')}
                  disabled={row.disableBureauDispute.experian}
                />
              )}
            </Box>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{ backgroundColor: `${getColor(row.status.experian)}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: getColor(row.status.experian) }}
                />
                {row.status.experian}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={` h-12  
            ${row.enable && '!bg-[#ECF1E7] border-y !border-gray-50'}
            ${hover && '!bg-[#EEEEEE]'}
            ${!row.enable && open ? '!bg-gray-3' : '!border-bottom-none'}
          `}
        >
          <Box className='flex flex-row gap-2'>
            <Box boxShadow={6} className='!w-fit !h-fit rounded-lg'>
              {row.enable && (
                <Checkbox
                  className='!p-0'
                  icon={
                    <Image
                      source={ICONS.unCheckBox}
                      classes='!w-[25.5px] !h-[25.5px]'
                    />
                  }
                  checkedIcon={
                    <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                  }
                  value={row.selected.equifax}
                  checked={row.selected.equifax}
                  onChange={(e) => handleChangeRowData(e, 'equifax')}
                  disabled={row.disableBureauDispute.equifax}
                />
              )}
            </Box>
            <Box className='flex flex-row rounded-2xl'>
              <Box
                className=' rounded-full flex items-center gap-2.5 px-2 py-1'
                sx={{ backgroundColor: `${getColor(row.status.equifax)}20` }}
              >
                <Box
                  className='w-2 h-2 rounded-full'
                  sx={{ backgroundColor: getColor(row.status.equifax) }}
                />
                {row.status.equifax}
              </Box>
            </Box>
          </Box>
        </TableCell>
        <TableCell
          className={`!border-bottom-none !py-0 
            ${hover && !open && '!bg-[#EEEEEE] rounded-r-2xl'}
            ${row.enable ? !open && '!bg-[#ECF1E7] !rounded-r-[18px] !border-gray-50' : '!border-bottom-none'}
          ${row.enable ? open && '!bg-[#ECF1E7] !rounded-tr-[18px] !border-gray-50' : '!border-bottom-none'}
          ${!row.enable && open ? '!bg-gray-3 !rounded-tr-[18px]' : '!border-bottom-none'}
        `}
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
        <TableCell style={{ padding: 0, borderBottom: 0 }} colSpan={6}>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Table>
              <TableHead className='!border-t !border-gray-100'>
                <TableRow className='hidden md:block bg-white !h-0'>
                  <TableCell className='!px-0 !py-0 !border-bottom-none !rounded-l-2xl w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-bottom-none  w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-bottom-none  w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-bottom-none  w-1/4' />
                  <TableCell className='!px-0 !py-0 !border-bottom-none !rounded-l-2xl' />
                </TableRow>
              </TableHead>

              <TableBody className='!border-t !border-gray-50'>
                {row.details.length > 0 &&
                  row.details.map((detailRow: any, index: number) => (
                    <TableRow key={`${detailRow.option + index}`}>
                      <TableCell
                        className={` h-12 !border-bottom-none !font-semibold w-1/4 
                        ${row.enable && open ? '!bg-[#E5EAE0]' : '!bg-gray-3'} 
                        ${index === row.details.length - 1 && '!rounded-bl-2xl'}`}
                      >
                        {detailRow.option} :
                      </TableCell>
                      <TableCell
                        className={` h-12 !border-bottom-none w-1/4 ${row.enable && open ? '!bg-[#E5EAE0]' : '!bg-gray-3'}`}
                      >
                        {detailRow.data.transUnion}
                      </TableCell>
                      <TableCell
                        className={` h-12 !border-bottom-none w-1/4 ${row.enable && open ? '!bg-[#E5EAE0]' : '!bg-gray-3'}`}
                      >
                        {detailRow.data.experian}
                      </TableCell>
                      <TableCell
                        className={` h-12 !border-bottom-none w-1/4 
                        ${row.enable && open ? '!bg-[#E5EAE0]' : '!bg-gray-3'}`}
                      >
                        {detailRow.data.equifax}
                      </TableCell>
                      <TableCell
                        className={`!min-w-[84px] h-12 !border-bottom-none 
                        ${row.enable && open ? '!bg-[#E5EAE0]' : '!bg-gray-3'}                        
                        ${index === row.details.length - 1 && '!rounded-br-2xl'}`}
                      />
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
});

export default AccountTableRow;
