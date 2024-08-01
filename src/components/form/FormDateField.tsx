import { DatePicker } from '@mui/x-date-pickers';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { type Any, type AnyObject } from '../../types';

const FormDateFieldPropTypes = {
  name: PropTypes.string.isRequired,
};

type FormDateFieldTypes = InferProps<typeof FormDateFieldPropTypes> | AnyObject;

function FormDateField({ name, ...other }: FormDateFieldTypes) {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }: Any) => {
        return (
          <DatePicker
            {...field}
            fullWidth
            sx={{
              width: '100%',
              '& .MuiOutlinedInput-input': {
                paddingTop: '14px',
                paddingBottom: '14px',
                paddingLeft: '16px',
                paddingRight: '16px',
                color: 'black !important',
                fontSize: '14px !important',
                fontWeight: '300 !important',
              },
              '& .MuiInputBase-root.MuiOutlinedInput-root': {
                backgroundColor: 'white !important',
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
            format='dd/MM/yyyy'
            localeText={{
              fieldMonthPlaceholder: () => 'MM',
              fieldDayPlaceholder: () => 'DD',
              fieldYearPlaceholder: () => 'YYYY',
            }}
            slotProps={{
              textField: {
                helperText: error?.message,
                error: !!error,
                placeholder: 'DD/MM/YYYY',
              },
            }}
            {...other}
          />
        );
      }}
    />
  );
}

FormDateField.propTypes = FormDateFieldPropTypes;

export default FormDateField;
