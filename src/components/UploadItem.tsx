import { LoadingButton } from '@mui/lab';
import { Box } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

import { ICONS } from '../utils';
import Image from './Image';
import { toast } from './NotiStackProvider';
import Text from './Text';

export type Props = {
  title: string;
  slug: string;
  uploadedFile: any;
  uploadFile: any;
  getFileUrl: any;
  onAction: () => void;
};

function UploadItem(props: Props) {
  const { title, slug, uploadedFile, uploadFile, getFileUrl } = props;

  const [loading, setLoading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: any) => {
    setLoading(true);
    try {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];

        await uploadFile(file, { slug, title });
        toast.info(`${title} uploaded successfully`);
      } else {
        toast.error(`Error uploading ${title}`);
      }
    } catch (e) {
      toast.error(`Error uploading ${title}`);
    }
    setLoading(false);
  }, []);

  const { getRootProps, getInputProps, open, acceptedFiles } = useDropzone({
    noClick: true,
    noKeyboard: true,
    maxFiles: 1,
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
    },
  });

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      const file = Object.values(acceptedFiles[0])[0];
      console.log(file);
    }
  }, [acceptedFiles]);

  const buttonAction = async (file: any) => {
    if (!uploadedFile) {
      open();
    } else {
      setLoading(true);
      try {
        const fileUrl = await getFileUrl(file.key);
        window.open(fileUrl, '_blank');
      } catch (e) {
        toast.error(`Error opening ${title}`);
      }
      setLoading(false);
    }
  };

  return (
    <Box className='flex flex-row items-center justify-between'>
      <Box className='flex flex-row items-center gap-2'>
        <Image source={uploadedFile ? ICONS.check : ICONS.warning} />
        <Text kind='content' title={title} />
      </Box>
      <Box {...getRootProps()}>
        <input {...getInputProps()} />
        <LoadingButton
          size='medium'
          color={uploadedFile ? 'success' : 'primary'}
          onClick={() => buttonAction(uploadedFile)}
          loading={loading}
        >
          {uploadedFile ? 'View' : 'Upload'}
        </LoadingButton>
      </Box>
    </Box>
  );
}

export default UploadItem;
