import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Button, TextField } from '@mui/material';
import { formatDistance } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import * as Yup from 'yup';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../components';
import { FormProvider, FormTextField } from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import {
  deleteFileThunk,
  getFilesThunk,
  getFileUrlThunk,
} from '../../../redux/files/thunk';
import { ICONS, IMAGES } from '../../../utils';
import CreditResponseModal from './CreditResponseModal';
import CreditResponseResponsiveTable from './CreditResponseResponsiveTable';
import CreditResponseTable from './CreditResponseTable';
import UploadResponsiveTable from './UploadResponsiveTable';
import UploadTable from './UploadTable';

function Documents({ files, getFiles, getFileUrl, deleteFile }: any) {
  const [reason, setReason] = useState({
    note: '',
    attachDocumentsUrl: '',
  });

  const { getRootProps, getInputProps, open, acceptedFiles } = useDropzone({
    noClick: true,
    noKeyboard: true,
  });
  const [path, setPath] = useState<string>('');
  const [showModal, setShowModal] = useState(false);

  const [uploadFiles, setUploadFiles] = useState<any[]>([]);

  useEffect(() => {
    getFiles();
  }, []);

  useEffect(() => {
    setUploadFiles(
      files?.data?.map((_data: any) => ({
        id: _data.id,
        fileName: _data.name,
        fileKey: _data.key,
        meta: _data.meta || {},
        uploadAt: formatDistance(new Date(_data.createdAt), new Date(), {
          addSuffix: true,
        }),
      })) || [],
    );
  }, [files.data]);

  const [changeValues, setChangeValues] = useState({
    fileName: '',
    documentType: '',
    ftcTheftRecoveryPhone: '',
  });
  const uploadDocumentSchema = Yup.object().shape({
    fileName: Yup.string().label('File Name').required(),
    ftcTheftRecoveryPhone: Yup.string()
      .label('FTC Theft Report number')
      .matches(/^d$/, 'FTC Theft Report number must be number')
      .required(),
  });
  const defaultValues = {
    fileName: '',
    documentType: '',
    ftcTheftRecoveryPhone: '',
  };
  const methods = useForm({
    resolver: yupResolver(uploadDocumentSchema),
    defaultValues,
  });

  const {
    setError,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      console.log(data);
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'UserNotFoundException') {
        customErrorMessage = "You're not registered yet 👀";
        setError('email', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'NotAuthorizedException') {
        customErrorMessage = 'Oops, incorrect password 👀';
        setError('password', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'UserNotConfirmedException') {
        customErrorMessage = "Oops, you're not verified yet 😬";
        setError('email', { type: 'manual', message: customErrorMessage });
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
      setValue('password', '');
    }
  };
  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  const handleTextChange = (e: any) => {
    setReason((v: any) => ({ ...v, description: e.target.value }));
  };

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      setPath(Object.values(acceptedFiles[0])[0] as string);
    }
  }, [acceptedFiles]);

  const creditResponses = [
    {
      id: 1,
      title: 'Urgent: Suspicious Activity Detected on Your Account',
      bureau: 'TransUnion',
      date: '03/17/2024',
    },
    {
      id: 2,
      title: 'Important Update: Your Monthly Credit Report is Ready to View',
      bureau: 'Experian',
      date: '03/15/2024',
    },
    {
      id: 3,
      title: 'Protect Your Identity: Important Action Required',
      bureau: 'Equifax',
      date: '01/11/2024',
    },
  ];

  const handleViewResponse = () => {
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const enabled = false;

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Box className='flex flex-col gap-14'>
        {enabled && (
          <Box>
            {' '}
            <Box className='flex flex-col gap-2'>
              <Text
                title='Here you can upload any mail responses or other documents'
                kind='subtitle5'
                classes='!text-gray-900'
              />
              <Text
                title='The file formats.PNG, JPEG, JPG types are allowed for ID Docs'
                classes='!text-xs !text-gray-500'
              />
            </Box>
            <Box className='flex flex-col xl:flex-row w-full'>
              <Box className='flex flex-col flex-1 md:mr-4 lg:mr-6 xl:mr-14'>
                <Box className='flex flex-col gap-6'>
                  <Box className='flex flex-col gap-2 w-full'>
                    <Text
                      title='FTC Theft Report number'
                      kind='comment'
                      classes='!font-semibold !text-gray-800'
                    />
                    <Box className='flex w-full relative'>
                      <FormTextField
                        name='FTC Theft Report number'
                        label='FTC Theft Report number'
                        placeholder='Enter the theft report number'
                        color='secondary'
                      />
                      {!errors.ftcTheftRecoveryPhone &&
                        changeValues.ftcTheftRecoveryPhone && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                    </Box>
                  </Box>
                  <Box className='flex md:flex-row gap-6 w-full  justify-between flex-col'>
                    <Box className='flex flex-col md:w-1/2 gap-2 w-full justify-between '>
                      <Text
                        title='Message or Notes about the document'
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
                          value={reason.note}
                          onChange={(e) => handleTextChange(e)}
                        />
                      </Box>
                    </Box>
                    <Box className='flex flex-col md:w-1/2 gap-2 w-full justify-between '>
                      <Text
                        title='Attach document'
                        kind='comment'
                        classes='!font-semibold'
                      />
                      <Box className='w-full h-[198px]  rounded-xl relative  '>
                        <Box className='w-full h-full absolute top-0 left-0'>
                          <Image
                            source={IMAGES.input}
                            classes='w-full h-full'
                          />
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
                </Box>
              </Box>
              <CardWithContainer classes='!bg-gray-50 w-[323px] h-[145px] flex flex-col justify-between mt-14 xl:mt-0 !p-8'>
                <Box className='flex flex-row items-center gap-2 pl-0.5 !-mt-0.5'>
                  <Image source={ICONS.file} />
                  <Text kind='caption' title='Required Documents' />
                </Box>
                <Box className='flex flex-col gap-[20px] mt-[16px] pl-0.5'>
                  <Box className='flex flex-row items-center justify-between'>
                    <Box className='flex flex-row items-center gap-2'>
                      <Image source={ICONS.warning} />
                      <Text
                        kind='content'
                        title='FTC Theft Report'
                        classes='!text-gray-500'
                      />
                    </Box>
                    <Button className='!text-sm text-red-500 !min-w-fit !px-0 py-0 !bg-transparent'>
                      Upload
                    </Button>
                  </Box>
                </Box>
              </CardWithContainer>
            </Box>
            <Box className='flex flex-col gap-2'>
              <Text
                title='Credit Bureau Responses'
                kind='comment'
                classes='!font-semibold'
              />
              <CardWithContainer
                bg='gray'
                classes='hidden lg:flex h-full w-full !pt-2 !px-2 !pb-0'
              >
                <CreditResponseTable
                  creditResponses={creditResponses}
                  handleViewResponse={handleViewResponse}
                />
              </CardWithContainer>
              <CardWithContainer
                bg='gray'
                classes='flex lg:hidden h-full w-full !pt-2 !px-2 !pb-3'
              >
                <CreditResponseResponsiveTable
                  creditResponses={creditResponses}
                  handleViewResponse={handleViewResponse}
                />
              </CardWithContainer>
            </Box>
          </Box>
        )}
        <Box className='flex flex-col gap-2'>
          <Text
            title='My Upload Files'
            kind='comment'
            classes='!font-semibold'
          />
          <CardWithContainer
            bg='gray'
            classes='hidden md:flex h-full w-full !pt-2 !px-2 !pb-0'
          >
            <UploadTable
              uploadFiles={uploadFiles}
              getFileUrl={getFileUrl}
              deleteFile={deleteFile}
              getFiles={getFiles}
            />
          </CardWithContainer>
          <CardWithContainer
            bg='gray'
            classes='flex md:hidden h-full w-full !pt-2 !px-2 !pb-0'
          >
            <UploadResponsiveTable
              uploadFiles={uploadFiles}
              getFileUrl={getFileUrl}
              deleteFile={deleteFile}
              getFiles={getFiles}
            />
          </CardWithContainer>
        </Box>
      </Box>
      <CreditResponseModal visible={showModal} onClose={handleClose} />
    </FormProvider>
  );
}

export default connect(
  ({ files }) => ({
    files,
  }),
  {
    getFiles: getFilesThunk,
    getFileUrl: getFileUrlThunk,
    deleteFile: deleteFileThunk,
  },
)(Documents);
