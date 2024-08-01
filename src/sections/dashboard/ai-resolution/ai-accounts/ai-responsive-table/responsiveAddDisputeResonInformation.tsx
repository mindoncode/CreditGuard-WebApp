import { Autocomplete, Box, Checkbox, TextField } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

import {
  CommonButton,
  CommonModal,
  Image,
  Text,
} from '../../../../../components';
import { AnyObject } from '../../../../../types';
import { ICONS, IMAGES } from '../../../../../utils';

const ResponsiveAddDisputeResonInformationPropTypes = {
  visible: PropTypes.bool.isRequired,
  id: PropTypes.number.isRequired,
  onAction: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};
type Props =
  | InferProps<typeof ResponsiveAddDisputeResonInformationPropTypes>
  | AnyObject;

function ResponsiveAddDisputeResonInformation(props: Props) {
  const { onAction, onClose, visible, id } = props;

  const [reason, setReason] = useState<any>({
    title: '',
    description: '',
    attachDocumentsUrl: '',
  });
  const [aiADvisorShow, setAIADvisorShow] = useState<boolean>(false);

  const names = ['Section 609', 'FCRA 611'];
  const [path, setPath] = useState<string>('');

  const handleChange = (e: any) => {
    setAIADvisorShow(true);
    setReason((v: any) => ({ ...v, title: e.target.innerText }));
  };

  const handleTextChange = (e: any) => {
    setReason((v: any) => ({ ...v, description: e.target.value }));
  };

  const handleClick = () => {
    onClose();
    onAction(id, reason, false);
  };

  const { getRootProps, getInputProps, open, acceptedFiles } = useDropzone({
    // Disable click and keydown behavior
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
      title='Add Dispute Reason'
      onClose={onClose}
      className='md:w-[887px] md:h-[600px] md:!px-8 !w-[calc(100%-30px)] !h-[calc(100%-50px)] !px-4'
    >
      <Box className='flex flex-col gap-8 w-full  border-t border-gray-100 mt-8'>
        <Box className='flex flex-col gap-2 mt-8'>
          <Text
            title='Dispute Reason'
            kind='comment'
            classes='!font-semibold '
          />
          <Autocomplete
            disablePortal
            id='combo-box-demo'
            options={[]}
            ListboxProps={{ style: { maxHeight: 300 } }}
            sx={{
              width: '100%',
              '& .MuiInputBase-input': {
                height: '15px',
              },
              '& label.Mui-focused': {
                color: 'white',
              },
              '& .MuiOutlinedInput-root': {
                '&.Mui-focused fieldset': {
                  borderColor: '#82C441',
                  borderWidth: 1,
                },
              },
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                size='medium'
                placeholder='Select the Dispute Reason '
              />
            )}
            value={reason.title}
            onChange={(e) => handleChange(e)}
          />
          {aiADvisorShow && (
            <Box className='flex flex-col !p-8 gap-6 bg-gray-900 rounded-b-[20px]'>
              <Box className='flex flex-row gap-4 w-fit'>
                <Image source={IMAGES.logoShort} classes='w-8 h-8' />
                <Box className='flex flex-col'>
                  <Text
                    title='AI Advisor'
                    kind='content'
                    classes='!text-white'
                  />
                  <Text
                    title='Statute Suggestions'
                    kind='content'
                    classes='!text-white'
                  />
                </Box>
              </Box>

              {names.map((item) => (
                <Box
                  key={item}
                  className='flex px-4 py-2 w-fit flex-row gap-3 items-center border  rounded-full border-green-500'
                >
                  <Checkbox
                    className='!p-0 !w-6 !h-6'
                    icon={
                      <Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />
                    }
                    checkedIcon={
                      <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                    }
                  />
                  <Text title={item} kind='content' classes='!text-white' />
                  <Image
                    source={ICONS.infoCircleInfo}
                    classes='w-[13.33px] h-[13.33px]'
                  />
                </Box>
              ))}
            </Box>
          )}
        </Box>
        <Box className='flex md:flex-row gap-6 w-full  justify-between flex-col'>
          <Box className='flex flex-col md:w-1/2 gap-2 w-full '>
            <Text title='Add Note' kind='comment' classes='!font-semibold' />
            <Box className='w-full h-[198px]  rounded-xl '>
              <TextField
                id='outlined-multiline-static'
                multiline
                rows={7.1}
                placeholder='You can write your note here'
                className='!w-full'
                autoFocus={false}
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': {
                      borderColor: '#82C441',
                      borderWidth: 1,
                    },
                  },
                  '& .MuiInputBase-root.MuiOutlinedInput-root ::placeholder': {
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
            <Box className='w-full h-[198px]  rounded-xl relative border border-dashed '>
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
            title='Add Dispute Reason'
            kind='gray'
            classes='md:!w-[241px] h-12 !w-full'
            onAction={() => handleClick()}
          />
        </Box>
      </Box>
    </CommonModal>
  );
}

export default ResponsiveAddDisputeResonInformation;
