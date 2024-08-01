import { Box } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import { IconTableButton, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';
import { IdentityFaqs } from '../../../utils/data';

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
    {
      id: 2,
      expanded: false,
    },
    {
      id: 3,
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
        <Box className='flex flex-col gap-2 '>
          <Box data-aos='fade-up'>
            <Text
              title='F.A.Q.'
              kind='subtitle4'
              classes='!text-green-500 !text-center'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text
              title='Your Questions, Answered'
              kind='lgTitle'
              classes='!text-center'
            />
          </Box>
        </Box>
        <Box className='flex items-center justify-center'>
          <Box className='flex !max-w-[800px] flex-col rounded-3xl gap-[10px]'>
            {IdentityFaqs.map((item, index) => (
              <Box className='flex w-full' key={item.id} data-aos='fade-up'>
                <Accordion
                  slotProps={{ transition: { timeout: 400 } }}
                  key={item.id}
                  expanded={expanded[index].expanded}
                  onChange={handleChange(index)}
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
                    <Box className='pt-[14px]'>
                      <Text
                        title={item.content}
                        kind='comment'
                        classes='!text-[#D7D7DA]'
                      />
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
