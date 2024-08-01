import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React, { useState } from 'react';

import { CommonButton, Image, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';
import { toast } from '../../../components/NotiStackProvider';
import { ICONS } from '../../../utils';

function UploadTable({ uploadFiles, getFiles, getFileUrl, deleteFile }: any) {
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
    <Table aria-label='simple table'>
      <TableHead className='!p-2'>
        <TableRow className='hidden md:flex  !h-[45px] '>
          <TableCell className='!py-0 !pr-0 !border-none !bg-white !rounded-l-2xl xl:!w-[825px]'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Name'
            />
            <Text classes='block md:hidden' title='Name' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white '>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title='Status'
            />
            <Text classes='block md:hidden' title='Status' />
          </TableCell>
          <TableCell className='!px-2 !py-0 !border-none !bg-white'>
            <Text
              classes='hidden md:block !font-medium !text-black'
              kind='content'
              title=''
            />
            <Text classes='block md:hidden' title='' />
          </TableCell>
          <TableCell className='!px-0 !py-0 !border-none !bg-white !rounded-r-2xl'>
            <Box className='flex justify-center items-center pr-2'>
              <Box className=' !bg-transparent' />
            </Box>
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody className=''>
        <TableRow className='h-2' />
        {uploadFiles.map((item: any) => (
          <TableRow
            key={item.id}
            className='!h-[70px] cursor-pointer'
            sx={{ '& > *': { borderBottom: 'unset' } }}
          >
            <TableCell className='!px-4 !py-0'>
              <Box className='flex flex-row gap-2 items-center'>
                <Image source={ICONS.fileText} classes='w-6 h-6' />
                <Text
                  title={item.fileName}
                  kind='content'
                  classes='!text-gray-800 !font-medium'
                />
              </Box>
            </TableCell>
            <TableCell className='!px-[3px] !py-0'>
              <Text
                title={item.uploadAt}
                kind='content'
                classes='!text-gray-800'
              />
            </TableCell>
            <TableCell className='!px-0 !py-0'>
              <Box className='flex flex-row justify-center'>
                <CommonButtonBase
                  icon={ICONS.trashIcon}
                  iconClasses='w-6 h-6'
                  kind='gray'
                  classes='!text-sm'
                  onAction={() => {
                    deleteUploadedFile(item);
                  }}
                  loading={loading === item.id}
                />
              </Box>
            </TableCell>
            <TableCell className='!pl-0 !pr-4 !py-0'>
              <Box className='flex flex-row justify-center'>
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
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default UploadTable;
