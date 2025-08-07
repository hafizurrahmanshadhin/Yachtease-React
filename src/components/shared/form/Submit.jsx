/* eslint-disable react/prop-types */
import { cn } from '../../../lib/utils';
export default function Submit({ children, className, disabled, isLoading }) {
  return (
    <button
      type="submit"
      className={cn(
        `w-full btn btn-primary rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] text-lg lg:text-xl xl:text-2xl leading-6 font-Inter font-semibold hover:scale-[0.99] transition-transform duration-100`,
        className,
        {
          'opacity-90': isLoading,
        }
      )}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
