import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import deleteButton from "../assets/delete.svg";
import HidePassowrd from "./HidePassowrd";
import PostSuccessfulModal from "./PostSuccessfulModal";
import ShowPassword from "./ShowPassword";
import { useAuth } from "@/hook/auth.hook";
import { ROLES } from "./constant";

function CancelPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const { changePassword } = useAuth();
  const { user } = useAuth();
  const userRole = ROLES[user?.role_id];

  const handleClose = () => {
    navigate(
      location.state?.previousPath ||
        `/dashboard/${userRole}/my-profile/security/`
    );
  };
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = (data) => {
    console.log("change password: ", data);
    changePassword(data);
    reset();
    navigate(-1);
  };

  const resetData = () => {
    reset();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#050E13] bg-opacity-50 z-[200] transform transition-all ease-out duration-300 text-light">
      <PostSuccessfulModal>
        <div className="mx-auto flex flex-col gap-6">
          <div className="flex items-center justify-between py-4 mb-6">
            <h1 className="text-xl sm:text-2xl font-semibold leading-9">
              Change password
            </h1>
            <img
              src={deleteButton}
              alt="Close"
              className="cursor-pointer w-4 sm:w-5 h-4 sm:h-5"
              onClick={handleClose}
            />
          </div>
          <div className="bg-[#FCFEE833] my-4 h-[0.75px]"></div>
          <form
            className="flex flex-col gap-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col gap-3">
              <label htmlFor="current_password" className="text-base leading-6">
                Current password
              </label>
              <div className="relative">
                <input
                  className="h-[50px] w-full py-4 px-3 rounded-[4px] border border-[#FFFFFF] border-opacity-40 bg-[#071218] outline-none placeholder:text-xs sm:placeholder:text-base placeholder:text-[#FFF] placeholder:text-opacity-70"
                  type={showPassword ? "text" : "password"}
                  placeholder="enter your current password"
                  id="current_password"
                  {...register("current_password")}
                />
                {showPassword ? (
                  <ShowPassword handleShowPassowrd={handleShowPassword} />
                ) : (
                  <HidePassowrd handleShowPassowrd={handleShowPassword} />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <label htmlFor="new_password" className="text-base leading-6">
                New password
              </label>
              <div className="relative">
                <input
                  className="h-[50px] w-full py-4 px-3 rounded-[4px] border border-[#FFFFFF] border-opacity-40 bg-[#050E13] outline-none placeholder:text-xs sm:placeholder:text-base placeholder:text-[#FFF] placeholder:text-opacity-70"
                  type={showPassword ? "text" : "password"}
                  placeholder="enter your new password"
                  id="new_password"
                  {...register("new_password")}
                />
                {showPassword ? (
                  <ShowPassword handleShowPassowrd={handleShowPassword} />
                ) : (
                  <HidePassowrd handleShowPassowrd={handleShowPassword} />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <label
                htmlFor="new_password_confirmation"
                className="text-base leading-6"
              >
                Confirm password
              </label>
              <div className="relative">
                <input
                  className="h-[50px] w-full py-4 px-3 rounded-[4px] border border-[#FFFFFF] border-opacity-40 bg-[#050E13] outline-none placeholder:text-xs sm:placeholder:text-base placeholder:text-[#FFF] placeholder:text-opacity-70"
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm your new password"
                  id="new_password_confirmation"
                  {...register("new_password_confirmation")}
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
                className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#071218] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]"
              >
                <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#B5BCC1]">
                  Cancel
                </p>
              </button>
              <button
                type="submit"
                className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#F9FD9E]"
              >
                <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#0F2836]">
                  Submit
                </p>
              </button>
            </div>
          </form>
        </div>
      </PostSuccessfulModal>
    </div>
  );
}

export default CancelPassword;
