import { useAuth } from '../../hook/auth.hook';
import { cn } from '../../lib/utils';
import Input from '../shared/form/Input';

export default function AccountCreation() {
  const { isSignupLoading } = useAuth();

  return (
    <>
      <h2 className="text-center section-title">Create your account</h2>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 xl:space-y-[30px] mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px] w-full max-w-[590px]">
        <Input name="email" label="Email" placeholder="Write your email" />
        <Input
          type="password"
          name="password"
          label="Password"
          placeholder="Write your password"
        />
        <Input
          type="password"
          name="password_confirmation"
          label="Confirm Password"
          placeholder="Write your confirm password"
        />
        <button
          disabled={isSignupLoading}
          className={cn(
            'w-full btn btn-primary rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] text-lg lg:text-xl xl:text-2xl leading-6 font-Inter font-semibold hover:scale-[0.99] transition-transform duration-100',
            {
              'opacity-50': isSignupLoading,
            }
          )}
        >
          Next
        </button>
      </div>
    </>
  );
}
