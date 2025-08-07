import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import downArrow from '../../../assets/select-form-arrow.svg';

const Select = ({
  name,
  label,
  placeholder,
  options,
  value,
  className,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const form = useFormContext();

  const {
    formState: { errors },
  } = form;

  const handleOpenCategories = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`relative ${className}`}>
      <label
        htmlFor={name}
        className="text-lg lg:text-xl xl:text-2xl leading-6 font-Inter"
      >
        {label}
      </label>
      <Controller
        name={name}
        control={form.control}
        render={({ field }) => (
          <select
            {...props}
            value={field.value}
            id={name}
            onClick={handleOpenCategories}
            onChange={field.onChange}
            className={`block w-full bg-dark border mt-[10px] border-white/20 rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] text-base lg:text-lg appearance-none outline-none focus:border-primary`}
          >
            <option value="" disabled selected={!value}>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      />

      {errors?.[name]?.message && (
        <p className="text-red-500 mt-1">{errors?.[name]?.message}</p>
      )}

      <div
        className={`absolute top-[58%] right-[2%] flex items-center pr-2 pointer-events-none transition-all duration-500 ${
          isOpen ? 'rotate-180' : 'rotate-0'
        }`}
      >
        <img src={downArrow} alt="icon" className="text-white" />
      </div>
    </div>
  );
};

export default Select;
