import styled from '@emotion/styled';
import {
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
} from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import React, { useState } from 'react';

import {
  CardWithContainer,
  CommonButton,
  IconTableButton,
  Image,
  Text,
} from '../../../../../components';
import { ICONS } from '../../../../../utils';
import { getColor } from '../../../../../utils/colors';
import AddDisputeResonInformation from '../add-dispute-reason-table/addDisputeResonInformation';

function ResponsiveTableAddDisputeReason(props: any) {
  const {
    onChangeDisputeReasonTableData,
    onDeleteDisputeReasonTableData,
    data,
  } = props;
  const [visible, setVisible] = useState<boolean>(false);
  const [id, setId] = useState<number>(0);
  const [idArray, setIdArray] = useState<any[]>([]);
  const [allOpen, setAllOpen] = useState<boolean>(false);

  const handleRemove = () => {
    onDeleteDisputeReasonTableData(id, true, false);
  };

  const handleAddDisputeReason = (reason: any) => {
    onChangeDisputeReasonTableData(id, reason, false);
  };

  const handleAll = () => {
    setAllOpen(!allOpen);
  };

  const Accordion = styled((sProps: any) => (
    <MuiAccordion disableGutters elevation={0} square {...sProps} />
  ))(() => ({
    '&::before': {
      display: 'none',
    },
  }));

  const handleAddDisputeReasonModal = (idInfo: number) => {
    setId(idInfo);
    setVisible(true);
  };

  const handleClose = () => {
    setVisible(false);
  };

  const handleChangeStatus = (index: number) => {
    if (idArray.includes(index)) {
      setIdArray(idArray.filter((sId) => sId !== index));
    } else {
      setIdArray((v) => [...v, index]);
    }
  };

  return (
    <Box className='flex flex-1 w-full'>
      <CardWithContainer bg='gray' classes='w-full h-full !p-2 !gap-0'>
        <Box className='w-full flex justify-end bg-white px-2 py-[4.5px] rounded-2xl'>
          <CommonButton
            icon={allOpen ? ICONS.minusWhiteIcon : ICONS.plusWhiteIcon}
            kind='dark'
            iconClasses={`w-4 ${allOpen ? 'h-[1.5px]' : 'h-4'}`}
            classes={`!w-8 !min-w-8 !h-8 !rounded-md ${allOpen && '!bg-red-500'}`}
            onAction={() => handleAll()}
          />
        </Box>
        <Box className='flex flex-col'>
          {data.map((row: any, index: number) => (
            <Box className='flex flex-col' key={`${`key${index}`}`}>
              <Accordion
                sx={{
                  boxShadow: 'none',
                  backgroundColor: 'transparent',
                  padding: 0,
                }}
                key={`${`key${index}`}`}
                expanded={idArray.includes(index) || allOpen}
                className={`${data.length - 1 !== index && '!border-b !border-gray-100'}  !shadow-none ${(idArray.includes(index) || allOpen) && '!bg-gray-3'} !my-2`}
              >
                <AccordionSummary
                  aria-controls='panel1-content'
                  id='panel1-header'
                  className={`${(idArray.includes(index) || allOpen) && '!border-b !border-gray-'} !pl-2 !my-0`}
                  sx={{
                    alignItems: 'baseline',
                    width: '100%',
                    '& .MuiAccordionSummary-content': {
                      marginTop: 0,
                      marginBottom: 0,
                    },
                  }}
                >
                  <Box className={`flex flex-col gap-4 py-2 w-full `}>
                    <Box className='flex flex-row justify-between'>
                      <Box className='flex flex-row  gap-3'>
                        <Image source={row.icon} classes='w-6 h-6 ' />
                        <Box className='flex flex-col gap-1'>
                          <Text
                            title={row.type}
                            kind='content'
                            classes='!font-semibold'
                          />
                          <Text
                            title={row.spensor}
                            classes='!text-gray-500 !text-xs'
                          />
                        </Box>
                      </Box>
                      <Box>
                        <Box className='h-full'>
                          <IconTableButton
                            icon={ICONS.mobileIcon}
                            kind='gray'
                            iconClasses='w-[17.5px]  h-[18px]'
                            classes={`!w-[52px] !min-w-[52px] !h-[52px] !bg-transparent !text-gray-900 `}
                            onAction={() => handleRemove()}
                          />
                          <IconTableButton
                            icon={
                              idArray.includes(index) || allOpen
                                ? ICONS.minusWhiteIcon
                                : ICONS.plusDarkIcon
                            }
                            hoverIcon={
                              idArray.includes(index) || allOpen
                                ? ICONS.minusWhiteIcon
                                : ICONS.plusWhiteIcon
                            }
                            iconClasses={`w-[10.33px] ${idArray.includes(index) || allOpen ? 'h-[2px]' : 'h-[10.33px]'}`}
                            classes={`!w-8 !min-w-8 !h-8 !text-gray-900 ${idArray.includes(index) || allOpen ? '!bg-red-500' : '!bg-white'}  hover:!text-white !rounded-md ${(idArray.includes(index) || allOpen) && '!bg-red-500'}`}
                            onAction={() => handleChangeStatus(index)}
                          />
                        </Box>
                      </Box>
                    </Box>
                    <Box className='flex flex-row justify-between mb-2'>
                      <Box className='flex flex-col gap-2'>
                        <Text title='TransUnion' classes='!text-xs' />
                        <Box className='flex flex-row rounded-2xl'>
                          <Box
                            className=' rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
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
                            {!row.selected.transUnion
                              ? '-'
                              : row.status.transUnion}
                          </Box>
                        </Box>
                      </Box>

                      <Box className='flex flex-col gap-2'>
                        <Text title='Experian' classes='!text-xs' />
                        <Box className='flex flex-row rounded-2xl'>
                          <Box
                            className=' rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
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

                      <Box className='flex flex-col gap-2'>
                        <Text title='Equifax' classes='!text-xs' />
                        <Box className='flex flex-row rounded-2xl'>
                          <Box
                            className='rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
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
                    </Box>
                    <CommonButton
                      title={`${row.reason.title ? 'View/Edit Dispute Reason' : 'Add Dispute Reason'}`}
                      kind=''
                      suffix={
                        row.reason.title
                          ? ICONS.checkCircleGreenIcon
                          : ICONS.exclamationCircleIcon
                      }
                      suffixClasses='w-[13px] h-[13px]'
                      classes={`!text-gray-500 hover:!bg-gray-100 flex flex-row gap-2 !p-0 ${idArray.includes(index) || allOpen ? '!bg-[#E7E7E7]' : '!bg-gray-3'}`}
                      onAction={() => handleAddDisputeReasonModal(row.id)}
                    />
                  </Box>
                </AccordionSummary>
                <AccordionDetails className={` !shadow-none !p-0`}>
                  {row.details.map((item: any, dIndex: number) => (
                    <Box
                      key={`${`subkey${dIndex}`}`}
                      className='flex flex-col w-full  !border-t border-gray-100'
                    >
                      <Box className='flex flex-col gap-2 px-2 py-[14px]'>
                        <Text
                          title={`${item.option}:`}
                          kind='content'
                          classes='!font-semibold'
                        />
                        <Box className='flex flex-row justify-between gap-5  w-full'>
                          <Text
                            title={item.data.transUnion}
                            kind='content'
                            classes='!w-1/3 break-all'
                          />
                          <Text
                            title={item.data.experian}
                            kind='content'
                            classes='!w-1/3 break-all'
                          />
                          <Text
                            title={item.data.equifax}
                            kind='content'
                            classes='!w-1/3 break-all'
                          />
                        </Box>
                      </Box>
                    </Box>
                  ))}
                </AccordionDetails>
              </Accordion>
              {index !== data.length - 1 && (
                <Divider className='!border-gray-100' />
              )}
            </Box>
          ))}
        </Box>
        <AddDisputeResonInformation
          visible={visible}
          onClose={handleClose}
          onAction={handleAddDisputeReason}
        />
      </CardWithContainer>
    </Box>
  );
}

export default ResponsiveTableAddDisputeReason;
