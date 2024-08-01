import { Box, Divider } from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';

import { CardWithContainer, Image, Text } from '../../../components';
import { getProtectionThunk } from '../../../redux/protection/thunk';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';
import FamilyProtectionForm from '../protection/custom-tabs/FamilyProtectionForm';

const FamilyProtectionTabPropTypes = {
  protection: PropTypes.oneOfType([PropTypes.object]).isRequired,
  getProtection: PropTypes.func.isRequired,
};
type Props = InferProps<typeof FamilyProtectionTabPropTypes> | AnyObject;

function FamilyProtectionTab({ getProtection, protection }: Props) {
  useEffect(() => {
    getProtection();
  }, []);

  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text title='Family Protection' kind='title1' />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='AIIDPRO Family Protection extends some of our most valuable identity theft benefits to your children. If they are ever the victim of identity theft, AIIDPRO is here to assist you with the identity restoration process and provides insurance* to minimize any financial burden. You can feel confident that your family is protected in the event of identity theft.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='Family Protection Includes'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col pl-2'>
            <Box className='flex flex-row gap-3 items-center'>
              <Box className='w-1 h-1 rounded-full bg-gray-500' />
              <Box className='flex flex-1'>
                <Text
                  title='Full Restoration benefits for each enrolled family member - additional details about the restoration process can be found on the restoration page'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
            </Box>
            <Box className='flex flex-row gap-3 items-center'>
              <Box className='w-1 h-1 rounded-full bg-gray-500' />
              <Box className='flex flex-1'>
                <Text
                  title='$25,000 Identity Theft Insurance policy for each enrolled family member. Each policy includes:'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
            </Box>
            <Box className='flex flex-col !ml-6'>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Replacement of lost wages'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Approved lawyers fees'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Box className='flex flex-1'>
                  <Text
                    title='Reasonable and necessary expenses associated with ID restoration'
                    kind='comment'
                    classes='!text-gray-500'
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='Enroll Family Members'
            kind='caption'
            classes='!font-semibold'
          />
          <Text
            title='Family Protection is available for any dependents (under the age of 24) living at the same address as the primary member.'
            kind='comment'
            classes='!text-gray-500'
          />
        </Box>
        <CardWithContainer bg='gray' classes='max-w-[1130px]'>
          <Box className='flex flex-col gap-8'>
            <Text title='Family member(s)' kind='subtitle' />

            <Divider className=' border-b border-gray-500' />
            <Box>
              {protection?.data?.family.map((data: any) => (
                <Box className='flex flex-row gap-2 rounded-2xl border border-green-500 h-[76px] !p-4 mb-4'>
                  <Image source={ICONS.statuseIcon} classes='w-6 h-6' />
                  <Box className='flex flex-col justify-between '>
                    <Text
                      title={`${data.firstName} ${data.lastName}`}
                      kind='comment'
                      classes='!font-semibold'
                    />
                    <Text
                      title='Protected'
                      classes='!text-xs !text-green-500'
                    />
                  </Box>
                </Box>
              ))}
            </Box>
            <FamilyProtectionForm
              showExtendedDetails
              submitButtonText='Add family member'
            />
          </Box>
        </CardWithContainer>
      </Box>
    </CardWithContainer>
  );
}

export default connect(({ protection }) => ({ protection }), {
  getProtection: getProtectionThunk,
})(FamilyProtectionTab);
