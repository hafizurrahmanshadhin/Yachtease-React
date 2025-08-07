import { useAuth } from "@/hook/auth.hook";
import { useGetSubscriptionPlans } from "@/hook/payment.hook";
import PlanCard from "./home/PlanCard";

function ChoosePlan() {
  const { data } = useGetSubscriptionPlans();
  const { user } = useAuth();

  const monthlyPricingPlans = data
    ?.filter((item) => item?.role?.id === user?.role_id)
    .map((item) => ({
      ...item,
      title: item?.feature?.plan_name,
      price: item?.feature?.plan_price,
      fullPrice: item?.feature?.plan_full_price,
      duration: "month",
      action: "Join Now!",
      features: [
        "30 Day Free Trial",
        "Monthly Pricing Options",
        "Annual Pricing Options",
      ],
      additionalFeatures: [
        "Advanced Analytics",
        "Multi-Currency Support",
        "API Integration",
        "Customizable Dashboard",
        "Dedicated Account Manager",
      ],
    }));

  console.log("monthlyPricingPlans", monthlyPricingPlans);

  return (
    <div className="flex flex-col mx-auto">
      <div className="text-light mb-8">
        <h1 className="text-2xl font-semibold leading-9 text-center">
          Choose Your Plan
        </h1>
        <p className="text-base leading-6 text-center">
          Select the best plan for your needs
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-light flex-wrap">
        {monthlyPricingPlans?.map((plan, index) => (
          <PlanCard key={index} plan={plan} index={index} />
        ))}
        {/*
          <div className="bg-[#071218] rounded-md p-12 max-w-[364px] w-full relative shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
            <div className=" bg-[#071218] rounded-[40px] px-3 py-2 absolute top-[-3%] left-[12%] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
              <p className="text-[#FFFFFF]">Current Plan</p>
            </div>
            <div className="mb-8">
              <h2 className="text-white font-inter text-[28px] font-bold leading-[120%] not-italic">
                Yachts
              </h2>
              <div className="flex gap-1">
                <h1 className="text-white font-inter text-5xl font-bold leading-[66px] tracking-[-0.56px] not-italic">
                  $150
                </h1>
                <h3 className="text-xl leading-5 font-semibold">/month</h3>
              </div>
            </div>
            <div className="flex flex-col gap-4 mb-8">
              <h3 className="text-xl leading-5 font-bold">Features:</h3>
              <div className="flex items-center gap-2">
                <img src={greenCircle} alt="" />
                <p className="text-base">
                  Nullam quis magna at mauris pretium hendrerit id eget urna.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={greenCircle} alt="" />
                <p className="text-base">
                  Integer sollicitudin erat vel consequat tristique.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={greenCircle} alt="" />
                <p className="text-base">
                  Suspendisse sed nulla efficitur, blandit magna at, rhoncus
                  ligula.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Advanced Analytics
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Multi-Currency Support
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  API Integration
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Customizable Dashboard
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Dedicated Account Manager
                </p>
              </div>
            </div>
            <div className="w-full">
              <button
                onClick={() => navigate(-1)}
                type="button"
                className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[40px] flex items-center justify-center text-white text-base bg-[#B5BCC1]"
              >
                <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#1E1E1E]">
                  Current Plan
                </p>
              </button>
            </div>
          </div>
          <div className="bg-[#071218] h-max rounded-md p-12 max-w-[364px] w-full shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
            <div className="mb-8">
              <h2 className="text-white font-inter text-[28px] font-bold leading-[120%] not-italic">
                Yachts
              </h2>
              <div className="flex gap-1">
                <h1 className="text-white font-inter text-5xl font-bold leading-[66px] tracking-[-0.56px] not-italic">
                  $1250
                </h1>
                <h3 className="text-xl leading-5 font-semibold">/lifetime</h3>
              </div>
            </div>
            <div className="flex flex-col gap-4 mb-8">
              <h3 className="text-xl leading-5 font-bold">Features:</h3>
              <div className="flex gap-2">
                // <GreenCircleSvg selected={selected} setSelected={setSelected}/>
                <img src={greenCircle} alt="" />
                <p className="text-base">
                  Nullam quis magna at mauris pretium hendrerit id eget urna.
                </p>
              </div>
              <div className="flex  gap-2">
                <img src={greenCircle} alt="" />
                <p className="text-base">
                  Integer sollicitudin erat vel consequat tristique.
                </p>
              </div>
              <div className="flex  gap-2">
                <img src={greenCircle} alt="" />
                <p className="text-base">
                  Suspendisse sed nulla efficitur, blandit magna at, rhoncus
                  ligula.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Advanced Analytics
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Multi-Currency Support
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  API Integration
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Customizable Dashboard
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={filledCircle} alt="" />
                <p className="text-[#8E8E8E] text-base leading-[140%]">
                  Dedicated Account Manager
                </p>
              </div>
            </div>
            <div className="w-full">
              <button
                onClick={() => navigate(-1)}
                type="button"
                className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[40px] flex items-center justify-center text-white text-base bg-[#F9FD9E]"
              >
                <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#1E1E1E]">
                  Switch to Lifetime Plan
                </p>
              </button>
            </div>
          </div>
          */}
      </div>
    </div>
  );
}

export default ChoosePlan;
