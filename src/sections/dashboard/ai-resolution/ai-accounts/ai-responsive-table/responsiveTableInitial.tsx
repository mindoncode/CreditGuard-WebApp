import styled from '@emotion/styled';
import {
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
} from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import {
  CardWithContainer,
  CommonButton,
  Text,
} from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { ICONS } from '../../../../../utils';
import ResponsiveTableInitialRow from './responsiveTableInitialRow';

const ResponsiveTableInitialPropTypes = {
  tableData: PropTypes.array.isRequired,
  createDisputeStatus: PropTypes.bool.isRequired,
  onChangeRowData: PropTypes.func,
};
type Props = InferProps<typeof ResponsiveTableInitialPropTypes> | AnyObject;

function ResponsiveTableInitial(props: Props) {
  const { tableData, createDisputeStatus, onChangeRowData } = props;

  const [allOpen, setAllOpen] = useState<boolean>(false);
  const [idArray, setIdArray] = useState<any[]>([]);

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

  const handleChangeStatus = (index: number) => {
    setAllOpen(false);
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
            <Box className='flex flex-col' key={`${`key${index}`}`}>
              <Accordion
                sx={{
                  boxShadow: 'none',
                  backgroundColor: 'transparent',
                  padding: 0,
                }}
                expanded={idArray.includes(index) || allOpen}
                className={` !shadow-none ${(idArray.includes(index) || allOpen) && '!bg-gray-3 !rounded-[18px]'} !my-2`}
                key={row.id}
              >
                <AccordionSummary
                  aria-controls='panel1-content'
                  id='panel1-header'
                  className={`${row.enable ? '!bg-green-10 border-y !border-gray-50 ' : '!bg-gray50 !border-none'} !my-0 !pl-2`}
                  sx={{
                    alignItems: 'baseline',
                    width: '100%',
                    '& .MuiAccordionSummary-content': {
                      marginTop: 0,
                      marginBottom: 0,
                    },
                  }}
                >
                  <ResponsiveTableInitialRow
                    row={row}
                    createDisputeStatus={createDisputeStatus}
                    onChangeRowData={onChangeRowData}
                    index={index}
                    active={idArray.includes(index) || allOpen}
                    handleChangeStatus={handleChangeStatus}
                  />
                </AccordionSummary>
                <AccordionDetails
                  className={`${idArray.includes(index) && createDisputeStatus && row.enable ? '!bg-green-10' : ''} !shadow-none !p-0`}
                >
                  {row.details.map((item: any, dIndex: number) => (
                    <Box
                      key={`${item.option + dIndex}`}
                      className='flex flex-col w-full !border-t border-gray-100'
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
              {index !== tableData.length - 1 && (
                <Divider className='!border-gray-100' />
              )}
            </Box>
          ))}
        </Box>
      </CardWithContainer>
    </Box>
  );
}

export default ResponsiveTableInitial;
