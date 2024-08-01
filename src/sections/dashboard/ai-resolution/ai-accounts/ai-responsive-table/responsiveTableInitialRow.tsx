import { Box, Checkbox } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { IconTableButton, Image, Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { ICONS } from '../../../../../utils';
import { getColor } from '../../../../../utils/colors';

const ResponsiveTableInitialRowPropTypes = {
  row: PropTypes.any.isRequired,
  index: PropTypes.number.isRequired,
  active: PropTypes.bool.isRequired,
  createDisputeStatus: PropTypes.bool,
  handleChangeStatus: PropTypes.func.isRequired,
  onChangeRowData: PropTypes.func.isRequired,
};
type Props = InferProps<typeof ResponsiveTableInitialRowPropTypes> | AnyObject;

const ResponsiveTableInitialRow = React.memo((props: Props) => {
  const {
    createDisputeStatus,
    row,
    onChangeRowData,
    index,
    active,
    handleChangeStatus,
  } = props;

  const handleClick = () => {
    handleChangeStatus(index);
  };

  return (
    <Box className={`flex flex-col gap-4 py-2 w-full `}>
      <Box className='flex flex-row md:justify-between'>
        {createDisputeStatus && (
          <Checkbox
            className='!p-0 !w-6 !h-6  !mr-2'
            icon={<Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />}
            checkedIcon={<Image source={ICONS.checkBox} classes='!w-6 !h-6' />}
            value={row.enable}
            checked={row.enable}
            name={row.type}
            onChange={(e) =>
              onChangeRowData && onChangeRowData(index, e.target.checked)
            }
          />
        )}
        <Box className='flex flex-row justify-between !w-full '>
          <Box className='flex flex-row  gap-3'>
            <Image source={row.icon} classes='w-6 h-6 ' />
            <Box className='flex flex-col gap-1'>
              <Text title={row.type} kind='content' classes='!font-semibold' />
              <Text
                title={row.spensor}
                kind='content'
                classes='text-gray-500 !text-xs'
              />
            </Box>
          </Box>
          <Box className='h-full'>
            <IconTableButton
              icon={active ? ICONS.minusWhiteIcon : ICONS.plusDarkIcon}
              hoverIcon={active ? ICONS.minusWhiteIcon : ICONS.plusWhiteIcon}
              iconClasses={`w-[10.33px] ${active ? 'h-[2px]' : 'h-[10.33px]'}`}
              classes={`!w-8 !min-w-8 !h-8 !text-gray-900 ${active ? '!bg-red-500' : '!bg-white'}  hover:!text-white !rounded-md ${active && '!bg-red-500'}`}
              onAction={() => handleClick()}
            />
          </Box>
        </Box>
      </Box>
      <Box className='flex flex-row justify-between'>
        <Box className='flex flex-col gap-2'>
          <Text title='TransUnion' classes='!text-xs' />
          <Box className='flex flex-row rounded-2xl'>
            <Box
              className=' rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
              sx={{ backgroundColor: `${getColor(row.status.transUnion)}20` }}
            >
              <Box
                className='w-2 h-2 rounded-full'
                sx={{ backgroundColor: getColor(row.status.transUnion) }}
              />
              {row.status.transUnion}
            </Box>
          </Box>
          {row.enable && (
            <Checkbox
              className='!p-0 !w-6 !h-6  !mr-2'
              icon={<Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />}
              checkedIcon={
                <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
              }
              value={row.selected.transUnion}
              checked={row.selected.transUnion}
              onChange={(e) =>
                onChangeRowData &&
                onChangeRowData(index, e.target.checked, 'transUnion')
              }
              disabled={row.disableBureauDispute.transUnion}
            />
          )}
        </Box>

        <Box className='flex flex-col gap-2'>
          <Text title='Experian' classes='!text-xs' />
          <Box className='flex flex-row rounded-2xl'>
            <Box
              className=' rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
              sx={{ backgroundColor: `${getColor(row.status.experian)}20` }}
            >
              <Box
                className='w-2 h-2 rounded-full'
                sx={{ backgroundColor: getColor(row.status.experian) }}
              />
              {row.status.experian}
            </Box>
          </Box>
          {row.enable && (
            <Checkbox
              className='!p-0 !w-6 !h-6  !mr-2'
              icon={<Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />}
              checkedIcon={
                <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
              }
              value={row.selected.experian}
              checked={row.selected.experian}
              onChange={(e) =>
                onChangeRowData &&
                onChangeRowData(index, e.target.checked, 'experian')
              }
              disabled={row.disableBureauDispute.experian}
            />
          )}
        </Box>

        <Box className='flex flex-col gap-2'>
          <Text title='Equifax' classes='!text-xs' />
          <Box className='flex flex-row rounded-2xl'>
            <Box
              className=' rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
              sx={{ backgroundColor: `${getColor(row.status.equifax)}20` }}
            >
              <Box
                className='w-2 h-2 rounded-full'
                sx={{ backgroundColor: getColor(row.status.equifax) }}
              />
              {row.status.equifax}
            </Box>
          </Box>
          {row.enable && (
            <Checkbox
              className='!p-0 !w-6 !h-6  !mr-2'
              icon={<Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />}
              checkedIcon={
                <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
              }
              value={row.selected.equifax}
              checked={row.selected.equifax}
              onChange={(e) =>
                onChangeRowData &&
                onChangeRowData(index, e.target.checked, 'equifax')
              }
              disabled={row.disableBureauDispute.equifax}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
});

export default ResponsiveTableInitialRow;
