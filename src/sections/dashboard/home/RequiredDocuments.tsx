import { Box } from '@mui/material';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';

import {
  CardWithContainer,
  Image,
  Text,
  UploadItem,
} from '../../../components';
import {
  createFileThunk,
  createFileUploadUrlThunk,
  getFilesThunk,
  getFileUrlThunk,
} from '../../../redux/files/thunk';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';
import { Documents } from '../../../utils/data';
import http from '../../../utils/http';

function RequiredDocuments({
  files,
  getFiles,
  createFile,
  getfileUrl,
  createFileUploadUrl,
}: AnyObject) {
  useEffect(() => {
    getFiles();
  }, []);

  const uploadFile = async (file: any, meta: any) => {
    const data = await createFileUploadUrl({ key: meta.slug, type: file.type });

    await http.axios.put(data.payload.url, file, {
      headers: {
        'Content-Type': file.type,
      },
    });

    await createFile({
      name: meta.title,
      type: meta.slug,
      key: data.payload.key,
      meta: { type: 'identity-document' },
    });

    getFiles();
  };

  const getFileUrl = async (key: string) => {
    const data = await getfileUrl({ key });
    return data.payload.url;
  };

  return (
    <CardWithContainer aos>
      <Box className='flex flex-row items-center gap-2 pl-0.5 !-mt-0.5'>
        <Image source={ICONS.file} />
        <Text kind='caption' classes='!font-bold' title='Required Documents' />
      </Box>
      <Box className='flex flex-col gap-[20px] mt-[16px] pl-0.5'>
        {Documents.map((item: any) => (
          <UploadItem
            {...item}
            slug={item.key}
            key={item.id}
            uploadedFile={
              files.data?.find((file: any) => file.type === item.key) || null
            }
            uploadFile={uploadFile}
            getFileUrl={getFileUrl}
            onAction={() => {}}
          />
        ))}
      </Box>
    </CardWithContainer>
  );
}

export default connect(
  ({ files }) => ({
    files,
  }),
  {
    getFiles: getFilesThunk,
    createFile: createFileThunk,
    getfileUrl: getFileUrlThunk,
    createFileUploadUrl: createFileUploadUrlThunk,
  },
)(RequiredDocuments);
