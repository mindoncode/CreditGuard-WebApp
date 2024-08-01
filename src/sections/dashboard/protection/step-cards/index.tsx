import { Box, Checkbox, FormControlLabel } from '@mui/material';
import React from 'react';

import { CommonButton, Image, Text } from '../../../../components';
import { ICONS } from '../../../../utils';
import IOSSwitch from '../IOSSwitch';
import { ItemCardContainer } from '../item-card-container';
import {
  TActionCardItemProps,
  TDarkCardItemProps,
  TFirstCardItemProps,
  TSecondCardItemProps,
  TThirdCardItemProps,
} from './types';

function FirstCardItem(props: TFirstCardItemProps) {
  const { icon, title, checked, onClick } = props;
  return (
    <ItemCardContainer active={checked} onClick={onClick}>
      <Box className='flex justify-between p-[15px] cursor-pointer'>
        <Box>
          <Image classes='w-8 h-8' source={icon} />
          <Text classes='!mt-2 text-gray-500' title={title} />
        </Box>
        <Box>
          <Checkbox
            className='w-max !p-0'
            checked={checked}
            icon={
              <Image classes='w-6 h-6' source={ICONS.checkboxRectUnchecked} />
            }
            checkedIcon={
              <Image classes='w-6 h-6' source={ICONS.checkboxRectChecked} />
            }
          />
        </Box>
      </Box>
    </ItemCardContainer>
  );
}

function SecondCardItem(props: TSecondCardItemProps) {
  const { title, checked, onClick } = props;
  return (
    <ItemCardContainer active={checked} onClick={onClick}>
      <Box className='flex justify-between p-[14px] cursor-pointer'>
        <Box>
          <FormControlLabel
            className='!m-0'
            value='item.value'
            control={
              <Checkbox
                className='!p-0 flex flex-row'
                checked={checked}
                icon={<Image source={ICONS.unchecked} classes='w-6 h-6' />}
                checkedIcon={<Image source={ICONS.check} classes='w-6 h-6' />}
              />
            }
            label={<Text classes='!ml-3 text-gray-500' title={title} />}
          />
        </Box>
      </Box>
    </ItemCardContainer>
  );
}

function ThirdCardItem(props: TThirdCardItemProps) {
  const {
    title,
    detail,
    description,
    checked,
    hideCheckIcon,
    onClick,
    addBtnTitle,
    onAdd,
    children,
  } = props;

  return (
    <ItemCardContainer active={checked} onClick={onClick}>
      <Box className='flex flex-col p-[15px] cursor-pointer'>
        <Box className='flex justify-between'>
          <Box className='flex'>
            <Image
              classes='w-6 h-6'
              source={checked ? ICONS.greenMark : ICONS.greenMarkDisabled}
            />
            <Box className='!mx-2 flex flex-col w-[182px]'>
              <Text classes=' !font-semibold' title={title} />
              {checked && detail && (
                <Text
                  classes={`!text-xs !mt-1 ${checked ? ' text-green-500' : ' text-gray-500'}`}
                  title={detail || ''}
                />
              )}
            </Box>
          </Box>
          {!hideCheckIcon && <IOSSwitch sx={{ m: 1 }} checked={checked} />}
        </Box>
        <Box className='flex flex-col'>
          {description && (
            <Text
              classes='!text-xs !mt-3 text-gray-500'
              title={description || ''}
            />
          )}
          {addBtnTitle && (
            <CommonButton
              classes='!mt-3'
              kind='gray'
              title={addBtnTitle}
              onAction={() => onAdd?.()}
            />
          )}
          {children}
        </Box>
      </Box>
    </ItemCardContainer>
  );
}

function DarkCardItem(props: TDarkCardItemProps) {
  const {
    title,
    detail,
    description,
    checked,
    hideCheckIcon,
    onClick,
    addBtnTitle,
    onAdd,
    containerClassName,
    children,
  } = props;

  return (
    <ItemCardContainer
      active={checked}
      onClick={onClick}
      className={containerClassName}
    >
      <Box className='flex flex-col p-[15px] cursor-pointer'>
        <Box className='flex justify-between'>
          <Box className='flex'>
            <Image
              classes='w-6 h-6'
              source={checked ? ICONS.greenMark : ICONS.greenMarkDisabled}
            />
            <Box className='!mx-2 flex flex-col'>
              <Text classes=' !font-semibold' title={title} />
              {detail && (
                <Text
                  classes={`!text-xs !mt-1 ${checked ? ' text-green-500' : ' text-gray-500'}`}
                  title={detail || ''}
                />
              )}
            </Box>
          </Box>
          {!hideCheckIcon && <IOSSwitch sx={{ m: 1 }} checked={checked} />}
        </Box>
        <Box className='flex flex-col'>
          {description && (
            <Text
              classes='!text-xs !mt-3 text-gray-500'
              title={description || ''}
            />
          )}
          {addBtnTitle && (
            <CommonButton
              classes='!mt-3'
              kind='gray'
              title={addBtnTitle}
              onAction={() => onAdd?.()}
            />
          )}
          {children}
        </Box>
      </Box>
    </ItemCardContainer>
  );
}

function ActionCardItem(props: TActionCardItemProps) {
  const { icon, title, description, checked, onClick } = props;
  return (
    <ItemCardContainer active={checked} onClick={onClick}>
      <Box className='flex flex-col p-[14px] cursor-pointer'>
        <Box className='flex justify-between'>
          <Box className='flex flex-col'>
            <Image classes='w-8 h-8' source={icon} />
            <Box className='flex flex-col'>
              <Text classes='!mt-2 !font-semibold' title={title} />
              <Text
                classes='!mt-2 !text-sm !font-normal !text-gray-500'
                title={description || ''}
              />
            </Box>
          </Box>
          <Image
            classes='w-6 h-6'
            source={
              checked ? ICONS.checkboxRectChecked : ICONS.checkboxRectUnchecked
            }
          />
        </Box>
      </Box>
    </ItemCardContainer>
  );
}

// need update(not use)
function InformationCardItem() {
  return (
    <Box className='flex mt-4 p-8 bg-gray-50 rounded-lg border border-error'>
      <Image classes='w-6 h-6' source={ICONS.inforCircleDisabled} />
      <Box className='!ml-2.5 flex flex-col'>
        <Text
          classes='!text-normal !font-semibold'
          title='Bitdefender Total Security with VPN'
        />
        <Text
          classes='!mt-2.5 !text-sm text-gray-500 tracking-[-0.1px]'
          title='offers complete device security and protection for your Windows, macOS, Android and iOS. It delivers easy device management with Bitdefender Central via web, Android and iOS apps. You receive unlimited VPN traffic for complete online privacy.'
        />
      </Box>
    </Box>
  );
}

export {
  ActionCardItem,
  DarkCardItem,
  FirstCardItem,
  InformationCardItem,
  SecondCardItem,
  ThirdCardItem,
};
