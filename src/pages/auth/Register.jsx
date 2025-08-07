import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router';
import logo from '../../assets/logo.png';
import AccountCreation from '../../components/register/AccountCreation';
import CrewDetails from '../../components/register/CrewDetails';
import FreelancerDetails from '../../components/register/FreelancerDetails';
import OTPVerification from '../../components/register/OTPVerification';
import PrimaryDetails from '../../components/register/PrimaryDetails';
import RoleSelection from '../../components/register/RoleSelection';
import SupplierDetails from '../../components/register/SupplierDetails';
import YachtDetails from '../../components/register/YachtDetails';
import { useAuth } from '../../hook/auth.hook';
import { flatten } from '../../lib/utils';

const getSteps = (roleId) => {
  const roleDetailsFields = {
    2: ['yacht_name', 'yacht_type'],
    3: ['business_name', 'business_category'],
    4: ['nationality', 'department'],
    5: ['freelancer_name', 'freelancer_category'],
  };

  return [
    { id: 1, label: 'User Identifier', fields: ['role_id'], sidebar: true },
    {
      id: 2,
      label: 'Primary Details',
      fields: ['first_name', 'last_name'],
      sidebar: true,
    },
    {
      id: 3,
      label: 'Role Details',
      fields: roleDetailsFields[roleId],
      sidebar: false,
    },
    {
      id: 4,
      label: 'Account Creation',
      fields: ['email', 'password', 'password_confirmation'],
      sidebar: true,
    },
    { id: 5, label: 'Verify Email', fields: ['otp'], sidebar: false },
  ];
};

const Register = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { signup, currentStep, setCurrentStep, SignupForm: form } = useAuth();

  const selectedRoleId = form.watch('role_id'); // Get the selected role
  const steps = getSteps(selectedRoleId);

  // Handle menu icon toggle
  const handleMenuIcon = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when clicking outside or on close icon
  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  const handleNextStep = async () => {
    if (currentStep < steps.length) {
      const isCurrentStepValid = await form.trigger(
        steps?.find((item) => item.id === currentStep)?.fields
      );
      if (isCurrentStepValid) setCurrentStep(currentStep + 1);
    }
  };

  const handleStepChange = async (stepId) => {
    if (currentStep < stepId) {
      const isCurrentStepValid = await form.trigger(
        flatten(
          steps?.filter((item) => item.id < stepId)?.map((item) => item.fields)
        )
      );

      if (isCurrentStepValid) setCurrentStep(stepId);
    } else {
      setCurrentStep(stepId);
    }
  };

  const RoleSpecificStep = {
    2: <YachtDetails handleNextStep={handleNextStep} />,
    3: <SupplierDetails handleNextStep={handleNextStep} />,
    4: <CrewDetails handleNextStep={handleNextStep} />,
    5: <FreelancerDetails handleNextStep={handleNextStep} />,
  };

  const RegisterStep = {
    1: <RoleSelection />,
    2: <PrimaryDetails handleNextStep={handleNextStep} />,
    3: RoleSpecificStep[selectedRoleId],
    4: <AccountCreation />,
  };

  return (
    <div className="min-h-screen flex bg-dark text-white">
      {/* Left Sidebar */}
      <div
        className={`${
          isOpen ? 'left-0' : '-left-full'
        } fixed top-0 lg:static w-[300px] sm:w-[350px] lg:w-[400px] p-8 py-6 sm:px-10 md:p-12 lg:p-14 border-r border-white/20 transition-all duration-500 z-[100] bg-dark h-screen`}
      >
        <div
          onClick={() => {
            handleCloseMenu();
            navigate('/');
          }}
          className="max-w-[145px] w-full mb-10 lg:mb-12 cursor-pointer"
        >
          <img className="w-full object-cover" src={logo} alt="logo" />
        </div>
        <h1 className="text-2xl lg:text-3xl xl:text-4xl leading-tight sm:leading-none font-semibold mb-8 sm:mb-[68px]">
          Get Started
        </h1>
        <div className="flex flex-col justify-between gap-16 lg:gap-20 relative">
          {steps
            .filter((step) => step.sidebar)
            .map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center gap-[30px] cursor-pointer relative z-20 ${
                  currentStep === step.id ? 'text-[#F9FD9E]' : ''
                }`}
                onClick={() => {
                  handleStepChange(step.id);
                  handleCloseMenu();
                }}
              >
                <div
                  className={`size-8 lg:size-10 xl:size-[48px] flex-shrink-0 flex items-center justify-center rounded-full border border-primary font-bold ${
                    currentStep >= step.id
                      ? 'bg-primary text-dark'
                      : 'bg-dark text-[#F9FD9E]'
                  }`}
                >
                  <span className="text-xl lg:text-2xl xl:text-3xl">
                    {index + 1}
                  </span>
                </div>
                <span className="text-xl lg:text-2xl xl:text-3xl text-primary">
                  {step.label}
                </span>
              </div>
            ))}
          {/* Vertical Line */}
          <div className="absolute left-4 lg:left-6 top-0 -translate-x-1/2 h-[100%] w-[2px] bg-primary z-10 m-0" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-6 md:p-7 lg:p-8">
        <div className="container flex items-center justify-between lg:hidden">
          <div className="py-5 sm:py-6 md:py-8 lg:py-10 xl:py-12 max-w-[120px] lg:max-w-[145px]">
            <img src={logo} alt="logo" />
          </div>

          {/* for small screen menu icon */}
          <div className="block lg:hidden" onClick={handleMenuIcon}>
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              color="#fff"
              height="30"
              width="30"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M4 6h16"></path>
              <path d="M7 12h13"></path>
              <path d="M10 18h10"></path>
            </svg>
          </div>
        </div>

        {
          <div className="h-full flex items-center justify-center">
            {currentStep < 5 && (
              <FormProvider {...form}>
                <form
                  onSubmit={form.handleSubmit(signup)}
                  className="w-full max-w-[590px]"
                >
                  {RegisterStep[currentStep]}
                </form>
              </FormProvider>
            )}
            {currentStep === 5 && <OTPVerification />}
          </div>
        }
      </div>

      {/* Overlay */}
      <div
        className={`fixed right-0 top-0 h-full w-full z-[40] lg:hidden bg-black opacity-40 transition-transform duration-500 ease-in-out origin-right ${
          isOpen ? 'scale-x-100' : 'scale-x-0'
        }`}
        onClick={handleCloseMenu}
      ></div>
    </div>
  );
};

export default Register;
