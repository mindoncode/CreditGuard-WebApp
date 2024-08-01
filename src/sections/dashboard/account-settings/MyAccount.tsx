import { Box, Divider } from '@mui/material';
import React, { useCallback, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { connect } from 'react-redux';

import { CommonButton, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';
import MyAvatar from '../../../components/MyAvatar';
import { toast } from '../../../components/NotiStackProvider';
import { ENVIRONMENT } from '../../../config';
import useAuth from '../../../hooks/useAuth';
import {
  createFileUploadUrlThunk,
  getFileUrlThunk,
} from '../../../redux/files/thunk';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { ICONS } from '../../../utils';
import http from '../../../utils/http';
import { updateStripePlan } from '../../../utils/stripe';
import UpdateAccountForm from './UpdateAccountForm';

function MyAccount({ getFileUrl, createFileUploadUrl }: any) {
  const { userData, updateProfilePicture } = useAuth();

  const [loading, setLoading] = useState(false);

  const [picture, setPicture] = useState<string | undefined>();

  const loadProfilePicture = async (key: string) => {
    const fileUrl = await getFileUrl({ key });
    setPicture(fileUrl.payload.url);
  };

  useMemo(() => {
    if (userData?.picture) {
      loadProfilePicture(userData.picture);
    }
  }, [userData?.picture]);

  const uploadFile = async (file: any, meta: any) => {
    const data = await createFileUploadUrl({ key: meta.slug, type: file.type });

    await http.axios.put(data.payload.url, file, {
      headers: {
        'Content-Type': file.type,
      },
    });

    await updateProfilePicture(data.payload.key);
  };

  const removeFile = async () => {
    await updateProfilePicture(undefined);
    setPicture(undefined);
  };

  const onDrop = useCallback(async (acceptedFiles: any) => {
    setLoading(true);
    try {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        await uploadFile(file, {
          slug: 'profile-picture',
          title: 'Profile Picture',
        });
        toast.info(`Profile picture updated successfully`);
      } else {
        toast.error(`Error uploading profile picture`);
      }
    } catch (e) {
      console.log(e);

      toast.error(`Error uploading profile picture`);
    }
    setLoading(false);
  }, []);

  const { open } = useDropzone({
    noClick: true,
    noKeyboard: true,
    maxFiles: 1,
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
    },
  });

  const handleManagePlan = async () => {
    await updateStripePlan(
      `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.accountSettings}`,
    );
  };

  return (
    <Box className='flex flex-col '>
      <Box className='flex flex-col md:flex-row justify-between'>
        <Box className='flex flex-col md:flex-row gap-4'>
          <MyAvatar src={picture} sx={{ height: 90, width: 90 }} />
          <Box className='flex flex-col gap-4'>
            <Text
              title='Profile picture'
              kind='caption'
              classes='!font-semibold'
            />
            <Box className='flex flex-row gap-4'>
              <CommonButton
                title='Upload image'
                kind='dark'
                type='upload'
                icon={ICONS.uploadIcon}
                iconClasses='w-4 h-4 !mr-2'
                classes='!h-12 !w-[170px]'
                onAction={() => open()}
                loading={loading}
              />
              <CommonButton
                title='Remove'
                kind='transparentUnderline'
                classes='!px-0 !min-w-fit'
                onAction={() => removeFile()}
                disabled={loading}
              />
            </Box>
            <Text
              title='*png, *jpeg files up to 10MB at least 400px by 400px'
              classes='!text-xs !text-gray-500'
            />
          </Box>
        </Box>
        <CommonButtonBase
          title='Manage Your Plan'
          kind='red'
          classes='md:!w-[207px] !h-14 !mt-8 md:!mt-0'
          onAction={handleManagePlan}
        />
      </Box>
      <Divider className='!my-14 !bg-gray-100' />
      <UpdateAccountForm />
    </Box>
  );
}

export default connect(null, {
  getFileUrl: getFileUrlThunk,
  createFileUploadUrl: createFileUploadUrlThunk,
})(MyAccount);
