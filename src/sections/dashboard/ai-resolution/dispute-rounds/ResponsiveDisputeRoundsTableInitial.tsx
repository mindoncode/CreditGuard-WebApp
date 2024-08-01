import styled from '@emotion/styled';
import { AccordionDetails, AccordionSummary, Box } from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import React, { useState } from 'react';

import {
  CardWithContainer,
  CommonButton,
  IconTableButton,
  Image,
  Text,
} from '../../../../components';
import { ICONS } from '../../../../utils';
import { getColor } from '../../../../utils/colors';

function ResponsiveDisputeRoundsTableInitial(props: any) {
  const { tableData } = props;

  const [allOpen, setAllOpen] = useState<boolean>(false);
  const [idArray, setIdArray] = useState<any[]>([]);

  const handleAll = () => {
    setAllOpen(!allOpen);
  };

  const Accordion = styled((sProps: any) => (
    <MuiAccordion disableGutters elevation={0} square {...sProps} />
  ))(() => ({
    '&:not(:last-child)': {
      borderBottom: 0,
    },
    '&::before': {
      display: 'none',
    },
  }));

  const handleChangeStatus = (index: number) => {
    if (idArray.includes(index)) {
      setIdArray(idArray.filter((id) => id !== index));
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
          {tableData.map((row: any, index: number) => (
            <Accordion
              key={`${`key${index}`}`}
              expanded={idArray.includes(index) || allOpen}
            >
              <AccordionSummary
                aria-controls='panel1-content'
                id='panel1-header'
                className='!bg-gray-50 !border-b-2 !border-gray-100'
                sx={{
                  alignItems: 'baseline',
                  width: '100%',
                }}
              >
                <Box className={`flex flex-col gap-4 py-2 w-full `}>
                  <Box className='flex flex-row justify-between'>
                    <Box className='flex flex-row  gap-3'>
                      <Image
                        source={ICONS.roundIcon}
                        classes='w-[19px] h-[19px]'
                      />
                      <Text title={row.round} kind='content' classes='' />
                    </Box>
                    <Box>
                      <Box className='h-full'>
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
                  <Box className='flex flex-row justify-between'>
                    <Box className='flex flex-row  gap-3'>
                      <Image
                        source={ICONS.calendarIcon}
                        classes='w-[19px] h-[19px]'
                      />
                      <Text title={row.date} kind='content' classes='' />
                    </Box>
                  </Box>

                  <Box className='flex flex-row justify-between'>
                    <Box className='flex flex-col gap-2 w-1/3'>
                      <Text title='TransUnion' classes='!text-xs' />
                      <Box className='flex flex-row rounded-2xl'>
                        <Box
                          className='rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
                          sx={{
                            backgroundColor: `${getColor(row.transUnion)}20`,
                          }}
                        >
                          <Box
                            className='w-2 h-2 rounded-full'
                            sx={{ backgroundColor: getColor(row.transUnion) }}
                          />
                          {row.transUnion.length > 10
                            ? `${row.transUnion.slice(0, 7)}...`
                            : row.transUnion}
                        </Box>
                      </Box>
                    </Box>

                    <Box className='flex flex-col gap-2 w-1/3'>
                      <Text title='Experian' classes='!text-xs' />
                      <Box className='flex flex-row rounded-2xl'>
                        <Box
                          className='rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
                          sx={{
                            backgroundColor: `${getColor(row.experian)}20`,
                          }}
                        >
                          <Box
                            className='w-2 h-2 rounded-full'
                            sx={{ backgroundColor: getColor(row.experian) }}
                          />
                          {row.experian.length > 10
                            ? `${row.experian.slice(0, 7)}...`
                            : row.experian}
                        </Box>
                      </Box>
                    </Box>

                    <Box className='flex flex-col gap-2 w-1/3'>
                      <Text title='Equifax' classes='!text-xs' />
                      <Box className='flex flex-row rounded-2xl'>
                        <Box
                          className=' rounded-full flex items-center gap-2.5 px-2 py-1 !text-xs'
                          sx={{ backgroundColor: `${getColor(row.equifax)}20` }}
                        >
                          <Box
                            className='w-2 h-2 rounded-full'
                            sx={{ backgroundColor: getColor(row.equifax) }}
                          />
                          {row.equifax.length > 10
                            ? `${row.equifax.slice(0, 7)}...`
                            : row.equifax}
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{ backgroundColor: '#F6F6F6', padding: 0 }}>
                <Box className='flex w-full  justify-end'>
                  <Box
                    sx={{ margin: 1 }}
                    className='flex flex-col gap-4 w-full'
                  >
                    {row.options.length > 0 &&
                      row.options.map(
                        (item: any, sIndex: number) =>
                          item.status && (
                            <Box key={`${`key${sIndex}`}`} className='w-full'>
                              <CommonButton
                                title={item.option}
                                kind={`${item?.type === 'dark' ? 'dark' : 'light'}`}
                                classes={`${item?.type === 'dark' ? '!text-white' : '!text-black'} !px-4 !py-[14px]`}
                                onAction={() => {}}
                              />
                            </Box>
                          ),
                      )}
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </CardWithContainer>
    </Box>
  );
}

export default ResponsiveDisputeRoundsTableInitial;
