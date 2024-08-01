import { TextField } from '@mui/material';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { type Any } from '../../types';

interface FormSelectTypes {
  name: string;
  label: string;
  color: string;
  placeholder?: string;
  data: any[];
}

function FormSelect({
  name,
  data = [],
  placeholder,
  ...other
}: FormSelectTypes) {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }: Any) => (
        <TextField
          {...field}
          select
          fullWidth
          val
          SelectProps={{ native: true }}
          error={!!error}
          placeholder={placeholder}
          helperText={error?.message}
          sx={{
            '& .MuiOutlinedInput-input': {
              paddingTop: '14px',
              paddingBottom: '14px',
              paddingLeft: '16px',
              paddingRight: '16px',
            },
            '& .MuiInputBase-root.MuiOutlinedInput-root': {
              backgroundColor: 'white !important',
            },
            '& .MuiNativeSelect-select': {
              color: 'black !important',
              fontSize: '14px !important',
              fontWeight: '300 !important',
            },
            '& .MuiInputLabel-outlined ': {
              display: 'none',
            },
            '& .MuiFormHelperText-root ': {
              marginLeft: 0,
              paddingLeft: 0,
              fontSize: 14,
              color: '#FF0909',
            },
            '& .MuiNativeSelect-iconOutlined ': {
              marginRight: '16px',
            },
            '& .MuiInputBase-root.MuiOutlinedInput-root ::placeholder': {
              color: '#B5B5B5 !important',
              fontWeight: '300 !important',
              fontSize: 14,
            },
            '& .MuiOutlinedInput-root': {
              '&.Mui-focused fieldset': {
                borderWidth: 1,
                borderColor: '#82C441',
              },
            },
            '& legend': { display: 'none' },
            '& fieldset': { top: 0 },
          }}
          {...other}
        >
          {data.length > 0 &&
            data.map((option: any) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
        </TextField>
      )}
    />
  );
}

export default FormSelect;
