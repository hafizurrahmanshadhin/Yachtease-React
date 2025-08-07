import { useEffect } from 'react';
import { Controller, FormProvider } from 'react-hook-form';
import OTPInput from 'react-otp-input';
import { Link, useNavigate } from 'react-router';
import logo from '../../assets/logo.png';
import Submit from '../../components/shared/form/Submit';
import { useAuth } from '../../hook/auth.hook';

export default function ForgetPasswordVerify() {
  const navigate = useNavigate();
  const {
    verifyForgetPasswordOTP,
    isVerifyForgetPasswordOTPLoading,
    sendForgetPasswordOTP,
    isSendForgetPasswordOTPLoading,
    otpExpTime,
    email,
    ForgetPasswordOTPForm: form,
    setIsTimer,
  } = useAuth();

  useEffect(() => {
    setIsTimer(true);
    return () => setIsTimer(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="container">
        <div
          onClick={() => {
            navigate('/');
          }}
          className="py-5 sm:py-6 md:py-8 lg:py-10 xl:py-12 max-w-[120px] lg:max-w-[145px] cursor-pointer"
        >
          <img src={logo} alt="logo" />
        </div>
      </div>

      <div className="flex-1 h-full flex items-center justify-center">
        <div className="max-w-[610px] w-full p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
          <h2 className="text-center section-title">Verify Reset Code</h2>
          <p className="text-base md:text-lg text-light leading-6 text-center mt-2">
            Enter the 6-digit code sent to {email}
          </p>

          <FormProvider {...form}>
            <form
              onSubmit={form.handleSubmit(verifyForgetPasswordOTP)}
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
                    containerStyle="justify-between"
                    inputStyle="bg-dark border border-white/20 rounded-lg outline-none text-primary text-center focus:border-primary text-2xl sm:text-3xl md:text-4xl !size-12 sm:!size-14 md:!size-16"
                    inputType="tel"
                    renderInput={(props) => <input {...props} />}
                  />
                )}
              />

              {form.formState.errors?.otp?.message && (
                <p className="text-red-500 text-sm mt-2">
                  {form.formState.errors?.otp?.message}
                </p>
              )}

              <Submit
                disabled={
                  !form.watch('otp') ||
                  form.watch('otp')?.length < 6 ||
                  isVerifyForgetPasswordOTPLoading ||
                  isSendForgetPasswordOTPLoading
                }
                className={`h-[50px] mt-3 mb-0 tracking-wide hover:bg-[#FFF] text-[#151515] text-base sm:text-lg font-normal leading-normal font-Inria w-full py-[10px] sm:py-4 rounded-lg bg-primary transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none my-4 sm:my-5 md:my-6 lg:my-7 xl:my-[30px] ${
                  !form.watch('otp') || form.watch('otp')?.length < 6
                    ? 'bg-opacity-70 hover:bg-opacity-70'
                    : 'bg-opacity-100'
                }`}
              >
                {isVerifyForgetPasswordOTPLoading
                  ? 'Verifying...'
                  : 'Verify Code'}
              </Submit>

              {otpExpTime > 0 && (
                <p className="text-base md:text-lg text-light font-Inter mb-3">
                  The Code Expire in{' '}
                  <span className="text-primary">{otpExpTime}</span> Second
                </p>
              )}

              <button
                className={`underline text-primary text-base md:text-lg cursor-pointer ${
                  otpExpTime > 0 || isSendForgetPasswordOTPLoading
                    ? 'opacity-70'
                    : 'opacity-100'
                }`}
                type="button"
                disabled={otpExpTime > 0 || isSendForgetPasswordOTPLoading}
                onClick={() => sendForgetPasswordOTP({ email })}
              >
                Resend Code
              </button>
            </form>
          </FormProvider>

          <div className="flex items-center justify-between flex-wrap gap-x-2.5 gap-y-1 mt-4 md:mt-6">
            <p className="text-base md:text-lg xl:text-xl text-light text-center font-Inter">
              Remember your password?
            </p>
            <Link
              to="/auth/login"
              className="hover:underline text-base md:text-lg xl:text-xl text-light text-center font-Inter"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
