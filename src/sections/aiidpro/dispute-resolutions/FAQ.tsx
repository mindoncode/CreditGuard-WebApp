import { Box } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import { IconTableButton, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';
import { DisputeFaqs } from '../../../utils/data';

const FAQPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof FAQPropTypes> | AnyObject;

function FAQ(props: Props) {
  const { fullScreen } = props;
  const [expanded, setExpanded] = useState<any[]>([
    {
      id: 0,
      expanded: false,
    },
    {
      id: 1,
      expanded: false,
    },
  ]);
  const handleChangeStatus = (idx: number) => {
    setExpanded((v) =>
      v.map((item, index) => {
        if (index === idx) return { ...item, expanded: !item.expanded };
        return item;
      }),
    );
  };

  const handleChange =
    (idx: number) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded((v) =>
        v.map((item, index) => {
          if (index === idx) return { ...item, expanded: newExpanded };
          return item;
        }),
      );
    };
  return (
    <Box className=' w-full flex justify-center '>
      <Box
        className={` ${fullScreen ? 'md:max-w-[1440px]' : 'w-full'} flex flex-col px-4 md:px-20 py-14 md:py-[140px] gap-14`}
      >
        <Box className='flex flex-col gap-8 justify-center items-center'>
          <Box className='flex flex-col gap-4 justify-center items-center md:w-[721px]'>
            <Box data-aos='fade-up'>
              <Text
                title='F.A.Q.'
                kind='subtitle4'
                classes='!text-green-500 !text-center'
              />
            </Box>
            <Box data-aos='fade-up'>
              <Text
                title='Answers at Your Fingertips'
                kind='lgTitle'
                classes='!text-center'
              />
            </Box>
          </Box>
          <Box className='md:w-[672px] justify-center' data-aos='fade-up'>
            <Text
              title={`Have questions? We've got answers. Our FAQ section is designed to provide you with quick, clear insights into the most common queries about our dispute resolution process:`}
              kind='comment'
              classes='!text-gray-500 !text-center'
            />
          </Box>
        </Box>
        <Box className='flex items-center justify-center'>
          <Box className='flex w-[800px] flex-col rounded-3xl gap-[10px]'>
            {DisputeFaqs.map((item, index) => (
              <Box
                className='flex w-full'
                data-aos='fade-up'
                key={`${`key${index}`}`}
              >
                <Accordion
                  key={item.id}
                  sx={{
                    '& .MuiPaper-root::before': {
                      height: '0 !important',
                    },
                  }}
                  expanded={expanded[index].expanded}
                  onChange={handleChange(index)}
                  slotProps={{ transition: { timeout: 400 } }}
                  className={` !bg-gray-700 !rounded-3xl !m-0  flex flex-col !p-[30px] w-full`}
                >
                  <AccordionSummary
                    aria-controls='panel2-content'
                    id='panel2-header'
                    className='w-full !min-h-fit !h-fit !mx-0 !px-0'
                    sx={{
                      '& .MuiAccordionSummary-content': {
                        margin: '0 !important',
                      },
                      '& .MuiAccordionSummary-root': {
                        margin: '0 !important',
                        paddingLeft: '0 !important',
                        paddingRight: '0 !important',
                      },
                      '& .MuiAccordionDetails-root': {
                        padding: '0 !important',
                      },
                      '& .MuiPaper-elevation': {
                        margin: '0 !important',
                      },
                    }}
                  >
                    <Box className='flex flex-row justify-between w-full items-center'>
                      <Text
                        title={item.title}
                        kind='caption'
                        classes='!text-white flex-1'
                      />
                      <IconTableButton
                        icon={
                          expanded[index].expanded
                            ? ICONS.faqMinus
                            : ICONS.faqPlus
                        }
                        iconClasses='w-6 h-6'
                        classes={`!w-12 !h-12 ${expanded[index].expanded ? '!bg-red-500' : '!bg-transparent !border !border-solid !border-[#868891]'} !rounded-full !min-w-fit`}
                        onAction={() => handleChangeStatus(index)}
                      />
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Box className='pt-[14px] flex flex-col gap-[14px]'>
                      <Text
                        title={item.content}
                        kind='comment'
                        classes='!text-[#D7D7DA]'
                      />
                      <Box className='flex flex-col'>
                        {item.subContent &&
                          item.subContent.map((subItem, idx) => (
                            <Box
                              key={`${`key${idx}`}`}
                              className='flex flex-row'
                            >
                              <Text
                                title='*'
                                kind='comment'
                                classes='!text-[#ABACB3]'
                              />
                              <Text
                                title={subItem}
                                kind='comment'
                                classes='!text-[#ABACB3]'
                              />
                            </Box>
                          ))}
                      </Box>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default FAQ;
