import { useEffect } from 'react';
import { Controller, FormProvider } from 'react-hook-form'; // Import useForm from react-hook-form
import OTPInput from 'react-otp-input';
import { useAuth } from '../../hook/auth.hook';
import Submit from '../shared/form/Submit';

export default function OTPVerification() {
  const {
    verifyEmail,
    isVerifyEmailLoading,
    sendOTP,
    isSendOTPLoading,
    otpExpTime,
    VerifyEmailForm: form,
    setIsTimer,
  } = useAuth();

  useEffect(() => {
    setIsTimer(true);
    return () => setIsTimer(false);
  }, []);

  return (
    <div className="max-w-[460px] w-full">
      <h2 className="text-center section-title">Verify your email</h2>

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(verifyEmail)}
          className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px] w-full mb-6"
        >
          <Controller
            name="otp"
            control={form.control}
            render={({ field }) => (
              <OTPInput
                value={field.value}
                onChange={field.onChange}
                numInputs={6}
                //   renderSeparator={<span>-</span>}
                containerStyle="justify-between"
                inputStyle="bg-dark border border-white/20 rounded-lg outline-none text-primary text-center focus:border-primary text-2xl sm:text-3xl md:text-4xl !size-12 sm:!size-14 md:!size-16"
                inputType="tel"
                renderInput={(props) => <input {...props} />}
              />
            )}
          />

          {form.formState.errors?.otp?.message && (
            <p className="text-red-500 text-sm">
              {form.formState.errors?.otp?.message}
            </p>
          )}

          <Submit
            disabled={
              !form.watch('otp') ||
              form.watch('otp')?.length < 6 ||
              isVerifyEmailLoading ||
              isSendOTPLoading
            }
            className={`h-[50px] mt-3 mb-0 tracking-wide hover:bg-[#FFF] text-[#151515] text-base sm:text-lg font-normal leading-normal font-Inria w-full py-[10px] sm:py-4 rounded-lg bg-primary  transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none my-4 sm:my-5 md:my-6 lg:my-7 xl:my-[30px] ${
              !form.watch('otp') || form.watch('otp')?.length < 6
                ? 'bg-opacity-70 hover:bg-opacity-70'
                : 'bg-opacity-100'
            }`}
          >
            {isVerifyEmailLoading ? 'Loading...' : 'Verify your account'}
          </Submit>
          {otpExpTime > 0 && (
            <p className="text-base md:text-lg text-light font-Inter mb-3">
              The Code Expire in{' '}
              <span className="text-primary">{otpExpTime}</span> Second
            </p>
          )}

          <button
            className={`underline text-primary text-base md:text-lg cursor-pointer ${
              otpExpTime > 0 || isSendOTPLoading ? 'opacity-70' : 'opacity-100'
            }`}
            type="button"
            disabled={otpExpTime > 0 || isSendOTPLoading}
            onClick={sendOTP}
          >
            Resend Code
          </button>
        </form>
      </FormProvider>
    </div>
  );
}
