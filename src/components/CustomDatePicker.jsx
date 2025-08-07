import React, { useState } from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../index.css';

const CustomDatePicker = ({ value, onChange, ...props }) => {
  const [open, setOpen] = useState(false);

  return (
    <ReactDatePicker
      selected={value}
      onChange={(date, e) => {
        onChange(date);
        setOpen(false);
      }}
      onFocus={() => setOpen(true)}
      open={open}
      className="bg-inherit focus:outline-none py-3 placeholder:text-secondary text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
      placeholderText="DD/MM/YYYY"
      dateFormat="dd/MM/yyyy"
      {...props}
    />
  );
};

export default CustomDatePicker;
