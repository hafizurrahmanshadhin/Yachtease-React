import { ROLES } from '@/components/constant';
import { useAuth } from '@/hook/auth.hook';
import { useLocation, useNavigate } from 'react-router';

function Security() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {user} = useAuth();
  const userRole = ROLES[user?.role_id];

  const basePath = pathname.startsWith('/dashboard')
    ? '/dashboard/yacht'
    : pathname.startsWith('/dashboard/supplier')
    ? '/dashboard/supplier'
    : pathname.startsWith('/dashboard/crew')
    ? '/dashboard/crew'
    : '/dashboard/freelancer';

  const handleChangePassword = () => {
    navigate(`/dashboard/${userRole}/my-profile/security/change-password`, {
      state: { previousPath: `/dashboard/${userRole}/my-profile/security/` },
    });
  };
  const handleChangeEmail = () => {
    navigate(`/dashboard/${userRole}/my-profile/security/change-email`, {
      state: { previousPath: `/dashboard/${userRole}/my-profile/security/` },
    });
  };
  const handleChangeNumber = () => {
    navigate(`${basePath}/my-profile/security/change-number`, {
      state: { previousPath: `${basePath}/my-profile/security/` },
    });
  };
  const DeleteAccount = () => {
    navigate(`${basePath}/my-profile/security/delete-account`, {
      state: { previousPath: `${basePath}/my-profile/security/` },
    });
  };
  return (
    <div className="bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)] w-full">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9 px-4 sm:px-8 pt-4 sm:pt-8">
        Security
      </h2>
      <div className="bg-[#FCFEE833] my-8 h-[0.75px]"></div>

      <div className="flex flex-col gap-10 px-4 sm:px-8 pb-4 sm:pb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
              Password
            </h1>
            <div className="flex items-start sm:items-center flex-col sm:flex-row gap-2 sm:gap-4">
              <p className="text-sm sm:text-base leading-6 text-[#B5BCC1]">
                Set a unique password to protect your account
              </p>
              <p className="bg-[#B5BCC1] w-[1px] h-5 sm:h-6 hidden sm:block"></p>
              <p className="text-sm sm:text-base leading-6 text-[#B5BCC1]">
                {/* Last Changed 03 Jan, 2024 */}
              </p>
            </div>
          </div>
          <button
            onClick={handleChangePassword}
            type="submit"
            className="flex items-center justify-center btn border bg-[#0F283666] text-light border-[#0F283666] border-opacity-40 w-full ml-auto sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded text-base"
          >
            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-center shrink-0 text-light w-[212px]">
              Change Password
            </p>
          </button>
        </div>
        {/* <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
              Change Phone Number{" "}
            </h1>
            <p className="text-sm sm:text-base leading-6 text-[#B5BCC1]">
              The Phone Number associated with the account
            </p>
          </div>
          <button
            onClick={handleChangeNumber}
            type="submit"
            className="flex items-center justify-center btn border bg-[#0F283666] text-light border-[#0F283666] border-opacity-40 w-full ml-auto sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded text-base"
          >
            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-center shrink-0 text-light w-[212px]">
              Change Number
            </p>
          </button>
        </div> */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
              Change Email Address
            </h1>
            <p className="text-sm sm:text-base leading-6 text-[#B5BCC1]">
              The email address associated with the account
            </p>
          </div>
          <button
            onClick={handleChangeEmail}
            type="submit"
            className="flex items-center justify-center btn border bg-[#0F283666] text-light border-[#0F283666] border-opacity-40 w-full ml-auto sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded text-base"
          >
            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-center shrink-0 text-light w-[212px]">
              Change Email
            </p>
          </button>
        </div>
        {/* <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
              Delete Account
            </h1>
            <p className="text-sm sm:text-base leading-6 text-[#B5BCC1]">
              Your account will be permanently deletedt
            </p>
          </div>
          <button
            onClick={DeleteAccount}
            type="submit"
            className="flex items-center justify-center btn border bg-[#0F283666] text-light border-[#0F283666] border-opacity-40 w-full ml-auto sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded text-base"
          >
            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-center shrink-0 text-light w-[212px]">
              Delete
            </p>
          </button>
        </div> */}
      </div>
    </div>
  );
}

export default Security;
