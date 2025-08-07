import rightClick from '@/assets/check-white.svg';
import logo from '@/assets/logo.png';
import { ROLES } from '@/components/constant';
import { useAuth } from '@/hook/auth.hook';
import { useNavigate } from 'react-router';

function ChooseAccessPlan() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <div className="container">
        <div
          className="py-5 sm:py-6 md:py-8 lg:py-10 xl:py-12 max-w-[120px] lg:max-w-[145px] cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img src={logo} alt="logo" />
        </div>
      </div>
      <div className="border border-white border-opacity-30 rounded-[10px] max-w-[1305px] w-full mx-auto bg-[#071218]">
        <div className="w-full p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
          <h2 className="section-title font-normal text-left mb-[50px]">
            Choose Your Access
          </h2>
          <div className="w-full flex gap-6 flex-col md:flex-row">
            <form className="w-full p-4 sm:p-7 flex flex-col justify-between gap-6 text-[#FFF] border border-white border-opacity-30 rounded-[10px] relative">
              <h4 className="text-primary text-sm leading-[28px] font-medium">
                Membership
              </h4>
              <div className="flex flex-col gap-5">
                <h2 className="section-title font-bold text-left">
                  Premium Packages Include
                </h2>
                <div className="flex flex-col gap-3">
                  {[
                    'Yachtease Messaging Platform',
                    'Personalized Dashboard',
                    'View Profiles & Contact Details',
                    'Customized to Each User',
                    'Buy & Sell With Secure Payments',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <img src={rightClick} alt="icon" />
                      <p className="text-base sm:text-lg leading-[18px]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(
                    `/dashboard/${
                      ROLES[user?.role_id]
                    }/my-profile/billing-information/choose-plan`
                  )
                }
                type="button"
                className="bg-primary rounded-[8px] px-[32px] py-[10px] w-full"
              >
                <p className="uppercase text-xs sm:text-sm leading-sm font-medium text-dark">
                  Start a 30 Day Free Trial Now!
                </p>
              </button>
              {/* special offer tag */}
              <div className="bg-primary rounded px-[6px] py-1 w-max absolute top-[-15px] right-[25px]">
                <p className="uppercase text-sm leading-sm font-medium text-dark">
                  special offer
                </p>
              </div>
            </form>
            <form className="w-full p-4 sm:p-7 flex flex-col justify-between gap-6 text-[#FFF] border border-white border-opacity-30 rounded-[10px]">
              <div className="flex flex-col gap-6">
                <h4 className="text-primary text-sm leading-[28px] font-medium">
                  Membership
                </h4>
                <div className="flex flex-col gap-5">
                  <h2 className="section-title font-bold text-left">
                    Get Limited Access
                  </h2>
                  <div className="flex flex-col gap-3">
                    {['View Suppliers', 'Read Our Blog'].map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <img src={rightClick} alt="icon" />
                        <p className="text-base sm:text-lg leading-[18px]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="border border-primary rounded-[8px] px-[32px] py-[10px] w-full"
              >
                <p className="text-xs sm:text-sm leading-sm font-medium text-primary">
                  Remain a Guest
                </p>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChooseAccessPlan;
