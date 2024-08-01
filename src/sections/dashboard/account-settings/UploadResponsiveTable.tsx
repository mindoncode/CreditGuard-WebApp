import { Box, Divider } from '@mui/material';
import React, { useState } from 'react';

import { CommonButton, Image, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';
import { toast } from '../../../components/NotiStackProvider';
import { ICONS } from '../../../utils';

function UploadResponsiveTable({
  uploadFiles,
  getFiles,
  getFileUrl,
  deleteFile,
}: any) {
  const [loading, setLoading] = useState('');

  const openUploadedFile = async (file: any) => {
    setLoading(file.id);
    try {
      const fileData = await getFileUrl({ key: file.fileKey });
      window.open(fileData.payload.url, '_blank');
    } catch (e) {
      toast.error(`Error opening ${file.fileName}`);
    }
    setLoading('');
  };
  const deleteUploadedFile = async (file: any) => {
    setLoading(file.id);
    try {
      await deleteFile({ fileId: file.id });
      getFiles();
    } catch (e) {
      toast.error(`Error opening ${file.fileName}`);
    }
    setLoading('');
  };
  return (
    <Box className='flex flex-col gap-2 mb-4'>
      <Box className='w-full flex items-center bg-white px-4 py-[4.5px] h-[45px] rounded-2xl'>
        <Text classes='!font-medium !text-black' kind='content' title='Name' />
      </Box>
      <Box className='flex flex-col pl-2'>
        {uploadFiles.map((item: any) => (
          <Box className='flex flex-col w-full gap-[20px]' key={item.id}>
            <Box className='flex flex-col' key={item.id}>
              <Box className='flex flex-row justify-between items-center'>
                <Box className='flex flex-row gap-2 items-center px-2 h-12'>
                  <Image source={ICONS.fileText} classes='w-6 h-6' />
                  <Text
                    title={item.fileName}
                    kind='content'
                    classes='!text-gray-800 !font-medium'
                  />
                </Box>
              </Box>
              <Box className='flex flex-row gap-3 px-2 mb-3'>
                <Text title={item.uploadAt} classes='!text-gray-500 !text-xs' />
              </Box>
              <Box className='flex flex-row items-center'>
                <CommonButtonBase
                  icon={ICONS.trashIcon}
                  iconClasses='w-6 h-6'
                  kind='gray'
                  classes='!text-sm !w-fit !h-fit'
                  onAction={() => {
                    deleteUploadedFile(item);
                  }}
                  loading={loading === item.id}
                />
                <CommonButton
                  suffix={ICONS.viewfileEye}
                  title='View File'
                  suffixClassesClasses='!w-4 !h-4'
                  kind=''
                  classes='!text-sm !bg-gray-100 !text-gray-90070 !flex !flex-row !gap-2'
                  onAction={() => {
                    openUploadedFile(item);
                  }}
                  loading={loading === item.id}
                />
              </Box>
            </Box>
            {uploadFiles.length !== item.id && <Divider />}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default UploadResponsiveTable;
