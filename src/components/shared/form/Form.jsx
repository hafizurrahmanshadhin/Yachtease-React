/* eslint-disable react/prop-types */
import { FormProvider, useForm } from 'react-hook-form';

export default function Form({ onSubmit, children, defaultValues, className }) {
  const methods = useForm({
    defaultValues: defaultValues,
  });

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className={`${className}`}
      >
        {children}
      </form>
    </FormProvider>
  );
}
