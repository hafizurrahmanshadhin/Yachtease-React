import { FormProvider } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';
import logo from '../../assets/logo.png';
import Input from '../../components/shared/form/Input';
import Submit from '../../components/shared/form/Submit';
import { useAuth } from '../../hook/auth.hook';

export default function ResetPassword() {
  const navigate = useNavigate();
  const {
    resetPassword,
    isResetPasswordLoading,
    ResetPasswordForm: form,
  } = useAuth();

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
          <h2 className="text-center section-title">Reset Password</h2>
          <p className="text-base md:text-lg text-light leading-6 text-center mt-2">
            Enter your new password below
          </p>
          <FormProvider {...form}>
            <form
              onSubmit={form.handleSubmit(resetPassword)}
              className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 xl:space-y-[30px] mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]"
            >
              <Input
                type="password"
                name="password"
                label="New Password"
                placeholder="Enter your new password"
              />
              <Input
                type="password"
                name="password_confirmation"
                label="Confirm New Password"
                placeholder="Confirm your new password"
              />
              <Submit
                isLoading={isResetPasswordLoading}
                disabled={isResetPasswordLoading}
              >
                Reset Password
              </Submit>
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
