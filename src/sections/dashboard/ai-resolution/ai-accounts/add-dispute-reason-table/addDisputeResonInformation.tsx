import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  ClickAwayListener,
  Paper,
  TextField,
  Tooltip,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useForm } from 'react-hook-form';
import { connect, useSelector } from 'react-redux';
import * as Yup from 'yup';

import {
  CommonButton,
  CommonModal,
  Image,
  Text,
} from '../../../../../components';
import { FormProvider, FormTextField } from '../../../../../components/form';
import {
  createFileThunk,
  createFileUploadUrlThunk,
} from '../../../../../redux/files/thunk';
import { AnyObject } from '../../../../../types';
import { COLORS, ICONS, IMAGES } from '../../../../../utils';
import BaseDisputeReasons from '../../../../../utils/disputeReasons';
import http from '../../../../../utils/http';
import { Plan } from '../../../../../utils/stripe';

const AddDisputeResonInformationPropTypes = {
  visible: PropTypes.bool.isRequired,
  onAction: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  createFile: PropTypes.any.isRequired,
  createFileUploadUrl: PropTypes.any.isRequired,
};

type Props = InferProps<typeof AddDisputeResonInformationPropTypes> | AnyObject;

const DefaultStatus = [
  {
    title: 'Section 609',
    label: '',
    isChecked: true,
    showToolTip: false,
    details: '',
  },
  {
    title: 'FCRA 611',
    label: '',
    isChecked: true,
    showToolTip: false,
    details: '',
  },
];

function AddDisputeResonInformation({
  onAction,
  onClose,
  visible,
  createFile,
  createFileUploadUrl,
}: Props) {
  const subscriptionData = useSelector((state: any) => state.subscription.data);
  const [plan] = useState<Plan>(subscriptionData.planName);
  const [files, setFiles] = useState<any[]>([]);
  const [list, setList] = useState<any[]>(
    BaseDisputeReasons.filter(
      (item) => !item.availableToPlan || item.availableToPlan.includes(plan),
    ).map((item) => ({
      ...item,
      label: item.title,
      custom: false,
      inputRequired: item.availableToPlan?.includes(plan),
      ...(item.availableToPlan?.includes(plan) && {
        inputTitle: 'FTC Theft Report Number',
        inputField: 'ftcTheftReportNumber',
        inputValidation: /^\d+$/,
      }),
    })),
  );
  const [searchStr, setSearchStr] = useState<string>('');
  const [customReason, setCustomReason] = useState<boolean>(false);
  const [changeButtonStyle, setChangeButtonStyle] = useState<boolean>(false);
  const [showAddCustomReasonButton, setShowAddCustomReasonButton] =
    useState<boolean>(false);
  const [reason, setReason] = useState({
    title: '',
    attachDocumentsUrl: '',
  });
  const [customInput, setCustomInput] = useState({
    required: false,
    title: null,
    field: null,
    validation: null,
  });

  const [aiADvisorShow, setAIADvisorShow] = useState<boolean>(false);
  const [status, setStatus] = useState(DefaultStatus);
  const [focus, setFocus] = useState<boolean>(false);

  useEffect(() => {
    if (reason.title) {
      const selected = list.find((item) => item.label === reason.title);
      if (selected) setCustomReason(selected.custom);
      else setCustomReason(false);

      setCustomInput({
        required: selected.inputRequired,
        title: selected.inputTitle,
        field: selected.inputField,
        validation: selected.inputValidation,
      });
    } else {
      setCustomReason(false);
    }
  }, [reason]);

  const handleChangeStatus = (title: string, value: boolean) => {
    setStatus((v) =>
      v.map((item) => {
        if (item.title === title) {
          return { ...item, isChecked: value, showToolTip: !item.showToolTip };
        }
        return item;
      }),
    );
  };

  const handleTooltipClose = (title: string) => {
    setStatus((v) =>
      v.map((item) => {
        if (item.title === title) {
          return { ...item, showToolTip: false };
        }
        return item;
      }),
    );
  };

  const handleChange = (e: any) => {
    const selectedStatus =
      list
        .find((item) => item.title === e.target.innerText)
        ?.sections.map((item: any) => ({
          ...item,
          label: item.title,
          title: item.label,
          isChecked: true,
          showToolTip: false,
        })) || DefaultStatus;
    setStatus(selectedStatus);
    setChangeButtonStyle(true);
    setAIADvisorShow(true);
    setFocus(false);
    setReason((v: any) => ({ ...v, title: e.target.innerText }));
  };

  const onSearch = (e: any) => {
    setSearchStr(e.target.value);
    const filtered = list.filter(
      (item) => item.label.toLowerCase() === e.target.value.toLowerCase(),
    );

    if (!filtered.length) setShowAddCustomReasonButton(true);
    else setShowAddCustomReasonButton(false);
  };

  const handleAddCustomReason = () => {
    setList((v) => [...v, { label: searchStr, custom: true }]);
    setReason((v: any) => ({ ...v, title: searchStr }));
  };

  const { getRootProps, getInputProps, open, acceptedFiles } = useDropzone({
    noClick: true,
    noKeyboard: true,
  });

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      setFiles([...files, ...acceptedFiles]);
    }
  }, [acceptedFiles]);

  const schema = Yup.object().shape({
    customInputData: Yup.string(),
    note: Yup.string().trim().required('Please add a dispute note'),
  });

  const [changeValues, setChangeValues] = useState({
    customInputData: '',
    note: '',
  });
  const defaultValues = {
    customInputData: '',
    note: '',
  };

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const uploadFiles = async (ftcTheftReportNumber: string) => {
    const slug = 'disput-letter-attachment';

    const data = await Promise.all(
      files.map((file, index) =>
        createFileUploadUrl({ key: `${slug}-${index}`, type: file.type }),
      ),
    );

    await Promise.all(
      files.map((file, index) =>
        http.axios.put(data[index].payload.url, file, {
          headers: {
            'Content-Type': file.type,
          },
        }),
      ),
    );
    await Promise.all(
      files.map((file, index) =>
        createFile({
          name: file.path,
          type: 'dispute-letter-file',
          key: data[index].payload.key,
          meta: {
            type: 'dispute-letter-attachment',
            ...(customInput.required && ftcTheftReportNumber !== ''
              ? { [customInput.field || '']: ftcTheftReportNumber }
              : {}),
          },
        }),
      ),
    );

    return data.map((file) => file.payload.key);
  };

  const onSubmit = async (data: any) => {
    const filesAttached = await uploadFiles(data.customInputData);

    const disputeData = {
      title: reason.title,
      isCustom: customReason,
      actApplied: status
        .filter((_status: any) => _status.isChecked)
        .map((_status: any) => _status.title),
      description: data.note,
      meta: {
        ...(customInput.required
          ? { [customInput.field || '']: data.customInputData }
          : {}),
      },
      filesAttached,
    };
    onAction(disputeData);
    onClose();
  };

  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  return (
    <CommonModal
      visible={visible}
      title='Add Dispute Reason'
      onClose={onClose}
      className='md:!w-[887px] md:!px-8 !w-[calc(100%-30px)] !max-h-[calc(100%-50px)] md:h-max !px-4'
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Box className='flex flex-col gap-8 w-full  border-t border-gray-100 mt-8'>
          <Box className='flex flex-col gap-2 mt-8'>
            <Text
              title='Dispute Reason'
              kind='comment'
              classes='!font-semibold '
            />
            <Box className='flex flex-col relative'>
              <Autocomplete
                disablePortal
                disableClearable
                id='combo-box-demo'
                limitTags={3}
                isOptionEqualToValue={(option, value) =>
                  value === undefined || value === '' || option.id === value.id
                }
                options={list}
                ListboxProps={{
                  style: {
                    maxHeight: 200,
                    border: `1px solid ${COLORS.gray100}`,
                    backgroundColor: `#F6F6F6 !important`,
                    borderRadius: '8px',
                  },
                  className: 'myCustomList !bg-[#F6F6F6]',
                }}
                sx={{
                  width: '100%',
                  backdropFilter: 'none !important',
                  backgroundColor: 'transparent !important',
                  '& .MuiInputBase-input': {
                    height: '15px',
                  },
                  '& .MuiAutocomplete-inputRoot': {
                    border: `1px solid ${reason.title ? COLORS.green500 : COLORS.gray100}`,
                  },
                  '& label.Mui-focused': {
                    color: 'white',
                  },
                  '& .mui-ltr-8qxk6b-MuiAutocomplete-listbox': {
                    backgroundColor: 'red !important',
                    bgcolor: 'red !important',
                  },
                  '&:hover $notchedOutline': {
                    borderColor: 'transparent',
                  },
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': {
                      borderColor: COLORS.green500,
                      borderWidth: 1,
                    },
                  },
                  '& .MuiAutocomplete-option': {
                    borderBottom: '1px solid red',
                    borderRadius: '0px !important',
                    backgroundColor: 'transparent !important',
                    bgcolor: 'red !important',
                  },
                  '&.MuiBackdrop-invisible': {
                    backgroundColor: 'transparent',
                    backdropFilter: 'none',
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size='medium'
                    placeholder='Select the Dispute Reason '
                    onChange={(e) => onSearch(e)}
                    onClick={() => setFocus(true)}
                  />
                )}
                value={reason.title}
                PaperComponent={({ children }) => {
                  return (
                    <Paper className='backdrop-filter-none bg-transparent'>
                      {children}
                      {showAddCustomReasonButton && (
                        <Button
                          color='primary'
                          fullWidth
                          className='!bg-black !text-white !flex !justify-center rounded-b-lg !rounded-t-none !py-[14px] hover:!bg-red-500'
                          onMouseDown={() => handleAddCustomReason()}
                        >
                          + Add Custom Reason
                        </Button>
                      )}
                    </Paper>
                  );
                }}
                onChange={(e) => handleChange(e)}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
              />
              {customReason && (
                <Box className='bg-red-10 text-red-500 absolute top-[14px] right-[40px] py-1 px-4 rounded-xl text-xs'>
                  Custom Reason
                </Box>
              )}
              {aiADvisorShow && (
                <Box
                  className={`
                  hidden md:flex flex-col md:flex-row !p-8 gap-6 bg-gray-900 rounded-b-[20px] mx-[1px] w-full -mt-1 z-10 
                  ${focus ? 'opacity-0' : 'opacity-100'}
                `}
                >
                  <Box className='flex flex-row gap-4'>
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

                  {status.map((item, index) => (
                    <Tooltip
                      key={`${`key${index}`}`}
                      title={
                        <Box className='flex p-4'>
                          <Box className='flex flex-col gap-2 '>
                            <Text title={item.label} classes='!text-xs' />
                            <Text title={item.details} classes='!text-xs' />
                            <Text
                              title='Read More'
                              classes='!text-green-500 !text-xs underline underline-offset-2'
                            />
                          </Box>
                        </Box>
                      }
                      arrow
                      componentsProps={{
                        tooltip: {
                          sx: {
                            bgcolor: COLORS.gray700,
                            '& .MuiTooltip-arrow': {
                              color: COLORS.gray700,
                            },
                          },
                        },
                      }}
                    >
                      <Box
                        className={`
                          flex flex-row gap-3 items-center px-4 h-10 border  rounded-full w-max
                          ${item.isChecked && 'border-green-500'}
                        `}
                        onClick={() =>
                          handleChangeStatus(item.title, !item.isChecked)
                        }
                      >
                        <Checkbox
                          className='!p-0 !w-6 !h-6'
                          checked={item.isChecked}
                          icon={
                            <Image
                              source={ICONS.modalUnCheckBoxIcon}
                              classes='!w-6 !h-6'
                            />
                          }
                          checkedIcon={
                            <Image
                              source={ICONS.checkBox}
                              classes='!w-6 !h-6'
                            />
                          }
                        />
                        <Text
                          title={item.title}
                          kind='content'
                          classes='!text-white'
                        />
                        <Image
                          source={ICONS.infoCircleInfo}
                          classes='w-[13.33px] h-[13.33px]'
                        />
                      </Box>
                    </Tooltip>
                  ))}
                </Box>
              )}
              {aiADvisorShow && (
                <Box
                  className={`
                  flex md:hidden flex-col md:flex-row !p-8 gap-6 bg-gray-900 rounded-b-[20px] mx-[1px] w-full -mt-1 z-10 
                  ${focus ? 'opacity-0' : 'opacity-100'}
                `}
                >
                  <Box className='flex flex-row gap-4'>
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

                  {status.map((item, index) => (
                    <ClickAwayListener
                      key={`${`key${index}`}`}
                      onClickAway={() => handleTooltipClose(item.title)}
                    >
                      <Tooltip
                        title={
                          <Box className='flex p-4 w-[272px]'>
                            <Box className='flex flex-col gap-2'>
                              <Text
                                title="Requires credit reporting. 
                              agenciesto furnish all data in a consumer'scredit file upon request, 
                              enablingindividuals to understand theircredit standing fully."
                                classes='!text-xs'
                              />
                              <Text
                                title='Read More'
                                classes='!text-green-500 !text-xs underline underline-offset-2'
                              />
                            </Box>
                          </Box>
                        }
                        PopperProps={{
                          disablePortal: true,
                        }}
                        open={item.showToolTip}
                        arrow
                        disableFocusListener
                        disableHoverListener
                        disableTouchListener
                        componentsProps={{
                          tooltip: {
                            sx: {
                              bgcolor: COLORS.gray700,
                              '& .MuiTooltip-arrow': {
                                color: COLORS.gray700,
                              },
                              marginLeft: '16px',
                            },
                          },
                        }}
                      >
                        <Box
                          className={`
                          flex flex-row gap-3 items-center px-4 h-10 border  rounded-full w-max
                          ${item.isChecked && 'border-green-500'}
                        `}
                          onClick={() =>
                            handleChangeStatus(item.title, !item.isChecked)
                          }
                        >
                          <Checkbox
                            className='!p-0 !w-6 !h-6'
                            checked={item.isChecked}
                            icon={
                              <Image
                                source={ICONS.modalUnCheckBoxIcon}
                                classes='!w-6 !h-6'
                              />
                            }
                            checkedIcon={
                              <Image
                                source={ICONS.checkBox}
                                classes='!w-6 !h-6'
                              />
                            }
                          />
                          <Text
                            title={item.title}
                            kind='content'
                            classes='!text-white'
                          />
                          <Image
                            source={ICONS.infoCircleInfo}
                            classes='w-[13.33px] h-[13.33px]'
                          />
                        </Box>
                      </Tooltip>
                    </ClickAwayListener>
                  ))}
                </Box>
              )}
            </Box>
          </Box>
          {aiADvisorShow && customInput.required && (
            <Box className='flex flex-col gap-2'>
              <Text
                title={customInput.title}
                kind='comment'
                classes='!font-semibold '
              />
              <Box className='flex w-full relative'>
                <FormTextField
                  name='customInputData'
                  label={customInput.title}
                  placeholder={`Enter ${customInput.title}`}
                  color='secondary'
                />
                {!errors.customInputData && changeValues.customInputData && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                  />
                )}
              </Box>
            </Box>
          )}
          <Box className='flex md:flex-row gap-6 w-full  justify-between flex-col'>
            <Box className='flex flex-col md:w-1/2 gap-2 w-full '>
              <Text title='Add Note' kind='comment' classes='!font-semibold' />
              <Box className='w-full h-[198px]  rounded-xl '>
                <FormTextField
                  id='outlined-multiline-static'
                  name='note'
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
                    <input multiple {...getInputProps()} />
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
                        title={`${
                          acceptedFiles.length > 0
                            ? files
                                .map((file) => Object.values(file)[0] as string)
                                .join(', ')
                            : 'Select a file or drag and drop here'
                        }`}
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
            <LoadingButton
              fullWidth
              size='large'
              type='submit'
              className={`!normal-case md:!w-[241px] h-12 !w-full ${changeButtonStyle ? '!text-white !bg-red-500 hover:!bg-red-600' : ' !text-gray-500 !bg-gray-200'}`}
              variant='contained'
              loading={isSubmitting}
            >
              Add Dispute Reason
            </LoadingButton>
          </Box>
        </Box>
      </FormProvider>
    </CommonModal>
  );
}

export default connect(null, {
  createFile: createFileThunk,
  createFileUploadUrl: createFileUploadUrlThunk,
})(AddDisputeResonInformation);
