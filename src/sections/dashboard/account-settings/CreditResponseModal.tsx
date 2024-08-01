import { Box, TextField } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

import { CommonButton, CommonModal, Image, Text } from '../../../components';
import useAuth from '../../../hooks/useAuth';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';

const CreditResponseModalPropTypes = {
  visible: PropTypes.bool.isRequired,
  onAction: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
};
type Props = InferProps<typeof CreditResponseModalPropTypes> | AnyObject;

function CreditResponseModal(props: Props) {
  const { onClose, visible } = props;
  const { userData } = useAuth();

  const [path, setPath] = useState<string>('');
  const [reason, setReason] = useState({
    title: '',
    description: '',
    attachDocumentsUrl: '',
  });

  const handleTextChange = (e: any) => {
    setReason((v: any) => ({ ...v, description: e.target.value }));
  };

  const { getRootProps, getInputProps, open, acceptedFiles } = useDropzone({
    noClick: true,
    noKeyboard: true,
  });

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      setPath(Object.values(acceptedFiles[0])[0] as string);
    }
  }, [acceptedFiles]);

  return (
    <CommonModal
      visible={visible}
      title='Protect Your Identity: Important Action Required'
      titleClasses='!text-gray-800 !text-lg md:!text-2xl !font-semibold !leading-[25.2px] !tracking-[0.02px] md:!leading-[33.6px]'
      onClose={onClose}
      className='md:!w-[887px] !px-4 md:!px-8 !w-[calc(100%-30px)] !max-h-[calc(100%-50px)] md:h-max '
    >
      <Box className='flex flex-col'>
        <Box className='flex flex-col mt-1 md:mt-0'>
          <Text title='Equifax' kind='content' classes='!text-gray-800' />
        </Box>
        <Box className='flex flex-col gap-8 w-full mt-8'>
          <Box className='flex flex-col border border-gray-100 rounded-md p-4 !bg-gray-50 gap-4'>
            <Text
              title={`Dear ,${userData?.firstName} ${userData?.firstName}`}
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='At Equifax, your security is our top priority. We recently noticed some activity on your account that requires additional verification to ensure your identity is protected.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='To help safeguard your personal information, we kindly ask that you provide the following documents:'
              kind='comment'
              classes='!text-gray-500'
            />
            <Box className='flex flex-col pl-[10px]'>
              <Box className='flex flex-row gap-[6px]'>
                <Text title='1.' kind='comment' classes='!text-gray-500' />
                <Text
                  title={`A copy of your government-issued photo ID (e.g., driver's license, passport).`}
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-[6px]'>
                <Text title='2.' kind='comment' classes='!text-gray-500' />
                <Text
                  title='Proof of your current address (e.g., utility bill, bank statement, lease agreement).'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-[6px]'>
                <Text title='3.' kind='comment' classes='!text-gray-500' />
                <Text
                  title='A recent pay stub or other proof of income.'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
            </Box>
            <Text
              title='Please securely email scanned copies or high-quality photos of these documents to our dedicated verification team at identityprotection@equifax.com. Make sure the documents are clear and all information is legible.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='If you have any questions or need assistance, our support team is here to help. You can reach us at 1-800-XXX-XXXX.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='Thank you for your prompt attention to this matter. By taking these steps, you help us protect your identity and maintain the security of your financial information.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='Best regards,'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='Equifax Customer Support'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          <Box className='flex md:flex-row gap-6 w-full  justify-between flex-col'>
            <Box className='flex flex-col md:w-1/2 gap-2 w-full '>
              <Text
                title='Your response'
                kind='comment'
                classes='!font-semibold'
              />
              <Box className='w-full h-[198px]  rounded-xl '>
                <TextField
                  id='outlined-multiline-static'
                  multiline
                  rows={7.1}
                  placeholder='You can write your note here'
                  className='!w-full'
                  autoFocus={false}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&.Mui-focused fieldset': {
                        borderWidth: 1,
                        borderColor: '#82C441',
                      },
                    },
                    '& .MuiInputBase-root.MuiOutlinedInput-root ::placeholder':
                      {
                        color: '#B5B5B5 !important',
                        fontWeight: '300 !important',
                        fontSize: 14,
                      },
                  }}
                  value={reason.description}
                  onChange={(e) => handleTextChange(e)}
                />
              </Box>
            </Box>
            <Box className='flex flex-col md:w-1/2 gap-2 w-full '>
              <Text
                title='Attach documents'
                kind='comment'
                classes='!font-semibold'
              />
              <Box className='w-full h-[198px]  rounded-xl relative  '>
                <Box className='w-full h-full absolute top-0 left-0'>
                  <Image source={IMAGES.input} classes='w-full h-full' />
                </Box>
                <Box className='container  h-full'>
                  <Box
                    {...getRootProps({ className: 'dropzone' })}
                    className='h-full'
                  >
                    <input {...getInputProps()} />
                    <Box className='flex flex-col gap-[9px] items-center justify-center h-full md:px-[79px] !px-[30px] '>
                      <Image
                        source={ICONS.cloudUploadIcon}
                        classes='w-[36px] h-[37.6px] z-0'
                      />
                      <Text
                        title=''
                        kind='content'
                        classes='!text-gray-500 z-0  absolute w-full h-full'
                      />
                      <Text
                        title={`${acceptedFiles.length > 0 ? path : 'Select a file or drag and drop here'}`}
                        kind='content'
                        classes='!text-gray-500 z-0'
                      />
                      <Box>
                        <CommonButton
                          title='Select file '
                          kind='gray3'
                          classes='!px-4'
                          onAction={open}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box className='flex justify-end'>
            <CommonButton
              title='Send Resonse'
              kind='red'
              classes='md:!w-[241px] h-12 !w-full'
              onAction={onClose}
            />
          </Box>
        </Box>
      </Box>
    </CommonModal>
  );
}

export default CreditResponseModal;
