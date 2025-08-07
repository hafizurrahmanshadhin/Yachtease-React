/* eslint-disable react/prop-types */

import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

export default function Input({ name, placeholder, className, label, type }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-[10px] font-normal">
      <label
        htmlFor={name}
        className="text-lg md:text-xl lg:text-2xl leading-6 font-Inter text-light"
      >
        {label}
      </label>
      <div className="relative">
        <input
          {...register(name)}
          id={name}
          type={showPassword ? 'text' : type}
          placeholder={placeholder}
          className={`block w-full placeholder:text-lg text-base lg:text-lg bg-dark border border-white/20 rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] outline-none focus:border-primary text-light ${className}`}
        />
        {type === 'password' && showPassword && (
          <EyeIcon
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          />
        )}
        {type === 'password' && !showPassword && (
          <EyeOffIcon
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          />
        )}
      </div>
      {errors?.[name]?.message && (
        <p className="text-red-500 mt-1">{errors?.[name]?.message}</p>
      )}
    </div>
  );
}
