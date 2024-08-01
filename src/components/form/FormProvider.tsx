import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import { FormProvider as Form } from 'react-hook-form';

const FormProviderPropTypes = {
  children: PropTypes.node.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  methods: PropTypes.any.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

type FormProviderTypes = InferProps<typeof FormProviderPropTypes>;

function FormProvider({ children, onSubmit, methods }: FormProviderTypes) {
  return (
    <Form {...methods}>
      <form onSubmit={onSubmit} style={{ width: '100%' }}>
        {children}
      </form>
    </Form>
  );
}

FormProvider.propTypes = FormProviderPropTypes;

export default FormProvider;
