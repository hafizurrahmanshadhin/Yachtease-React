import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import deleteButton from '../assets/delete.svg';
import removeAccount from '../assets/remove-account.svg';
import HidePassowrd from './HidePassowrd';
import PostSuccessfulModal from './PostSuccessfulModal';
import ShowPassword from './ShowPassword';

function DeleteAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const location = useLocation();

  const handleClose = () => {
    navigate(
      location.state?.previousPath || '/dashboard/yacht/my-profile/security/'
    );
  };
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = (data) => {
    console.log('change number: ', data);
    reset();
  };

  const resetData = () => {
    reset();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#050E13] bg-opacity-50 transform transition-all ease-out duration-300 text-light z-[200]">
      <PostSuccessfulModal>
        <div className="mx-auto flex flex-col">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-xl sm:text-2xl font-semibold leading-9">
              Delete Account
            </h1>
            <img
              src={deleteButton}
              alt="Close"
              className="cursor-pointer w-4 sm:w-5 h-4 sm:h-5"
              onClick={handleClose}
            />
          </div>
          <div className="bg-[#FCFEE833] my-4 h-[0.75px]"></div>
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-lg sm:text-xl font-medium leading-[30px] mb-4 text-center">
                Are you sure you want to delete your account? To delete your
                account, Type your password.
              </h1>
              <div className="flex items-center gap-4 flex-1">
                <img
                  src={removeAccount}
                  alt="icon"
                  className="w-4 sm:w-5 h-4 sm:h-5"
                />
                <p className="text-xs sm:text-sm leading-5">
                  Deleting your account will permanently remove your profile and
                  all associated data. This action cannot be undone.
                </p>
              </div>
            </div>
            <form
              className="flex flex-col gap-6"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="flex flex-col gap-3">
                <label
                  htmlFor="current-password"
                  className="text-sm sm:text-base leading-6"
                >
                  Current Password
                </label>
                <div className="relative">
                  <input
                    className="h-[50px] w-full py-4 px-3 rounded-[4px] border border-[#FFFFFF] border-opacity-40 bg-[#050E13] outline-none placeholder:text-xs sm:placeholder:text-base placeholder:text-[#FFF] placeholder:text-opacity-70"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="enter your Current password"
                    id="current-password"
                    {...register('current-password')}
                  />
                  {showPassword ? (
                    <ShowPassword handleShowPassowrd={handleShowPassword} />
                  ) : (
                    <HidePassowrd handleShowPassowrd={handleShowPassword} />
                  )}
                </div>
              </div>

              <div className="bg-[#FCFEE833] my-4 h-[0.75px]"></div>
              <div className="flex flex-wrap items-center justify-end gap-6">
                <button
                  type="button"
                  onClick={resetData}
                  className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 sm:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#071218] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]"
                >
                  <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#B5BCC1]">
                    Cancel
                  </p>
                </button>
                <button
                  type="submit"
                  className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 sm:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#F53232]"
                >
                  <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#FFF]">
                    Delete
                  </p>
                </button>
              </div>
            </form>
          </div>
        </div>
      </PostSuccessfulModal>
    </div>
  );
}

export default DeleteAccount;
