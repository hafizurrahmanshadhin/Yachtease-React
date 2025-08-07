import { useEffect } from 'react';
import { Controller } from 'react-hook-form';
import { useLocation } from 'react-router';
import chevronRightIcon from '../../assets/chevron-right.svg';
import crewImg from '../../assets/crews.svg';
import freelancerImg from '../../assets/freelancers.svg';
import suppliersImg from '../../assets/suppliers.svg';
import yachtsImg from '../../assets/yachts.svg';
import { useAuth } from '../../hook/auth.hook';

const roles = [
  {
    image: yachtsImg,
    label: 'Yacht',
    id: 2,
  },
  {
    image: suppliersImg,
    label: 'Supplier',
    id: 3,
  },
  {
    image: crewImg,
    label: 'Crew',
    id: 4,
  },
  {
    image: freelancerImg,
    label: 'Freelancer',
    id: 5,
  },
];

export default function RoleSelection() {
  const { SignupForm: form, setCurrentStep } = useAuth();
  const { state } = useLocation();
  const role_id = state?.role_id;

  useEffect(() => {
    if (role_id) {
      form.setValue('role_id', role_id);
    }
  }, [role_id]);

  return (
    <>
      <h2 className="section-title text-center">
        Choose your role to start using{' '}
        <span className="text-primary">YACHTEASE</span>
      </h2>

      <Controller
        control={form.control}
        name="role_id"
        render={({ field }) => (
          <div className="space-y-4 max-w-[590px] w-full mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
            {roles.map((role) => (
              <div
                key={role.label}
                className={`border rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] flex gap-5 justify-between items-center cursor-pointer hover:border-primary ${
                  field.value === role.id ? 'border-primary' : 'border-white/20'
                }`}
                onClick={() => {
                  field.onChange(role.id);
                  setCurrentStep(2);
                }}
              >
                <div className="flex gap-5 items-center">
                  <div className="size-6 md:size-7 lg:size-8 xl:size-9">
                    <img
                      src={role.image}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="text-lg md:text-xl lg:text-[26px] leading-6">
                    {role.label}
                  </p>
                </div>
                <div className="size-5 md:size-6">
                  <img
                    src={chevronRightIcon}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      />
      {form.formState.errors?.role_id?.message && (
        <p className="text-red-500 mt-2">
          {form.formState.errors?.role_id?.message}
        </p>
      )}
    </>
  );
}
