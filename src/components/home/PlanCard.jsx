import { useAuth } from "@/hook/auth.hook";
import {
  useCreateSubscription,
  useUpdateSubscription,
} from "@/hook/payment.hook";
// import { Loader2 } from 'lucide-react';
import { useNavigate } from "react-router";

const PlanCard = ({ plan }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { mutate: createSubscription, isPending: isCreatePending } =
    useCreateSubscription();
  const { mutate: updateSubscription, isPending: isUpdatePending } =
    useUpdateSubscription();

  console.log(user);

  // Find active subscription
  const activePlan = user?.subscrioptions?.find(
    (subscription) => subscription.status === "active"
  );

  // Check if current plan is the user's active subscription
  const isPlanSubscribed = activePlan?.plan?.features?.some(
    (feature) => feature.id === plan?.id
  );

  const isUserSubscribed = !!activePlan;

  // Check if user has an ACTIVE (not cancelled) subscription to this specific plan
  const hasActiveSubscriptionToPlan = user?.subscrioptions?.some(
    (subscription) =>
      subscription.status === "active" &&
      subscription.plan?.features?.some((feature) => feature.id === plan?.id)
  );

  const isUserEligible = user?.role_id === plan?.role?.id;
  const planPeriod =
    plan?.plan?.slug === "monthly"
      ? "month"
      : plan?.plan?.slug === "yearly"
      ? "year"
      : "lifetime";

  const handlePayment = () => {
    if (user) {
      if (isUserSubscribed) {
        updateSubscription({
          subscription_id: activePlan?.id,
          plan_feature_id: plan?.id,
        });
      } else {
        createSubscription(plan?.id);
      }
    } else {
      navigate("/auth/register", { state: { role_id: plan?.role?.id } });
    }
  };

  // Button should be disabled if:
  // 1. Loading state (creating/updating subscription)
  // 2. User has active subscription to this plan
  // 3. User is not eligible for this plan (wrong role)
  const disabledButton =
    isCreatePending ||
    isUpdatePending ||
    hasActiveSubscriptionToPlan ||
    !isUserEligible;

  const disabledClass = disabledButton
    ? "opacity-60 bg-gray-200 cursor-not-allowed"
    : "";

  // Show "Current Plan" badge only if this is the user's active plan
  const showCurrentPlanBadge = isPlanSubscribed && user;

  // Determine button text
  const getButtonText = () => {
    if (!user) return "Register";
    if (isPlanSubscribed) return "Current Plan";
    if (hasActiveSubscriptionToPlan) return "Current Plan";
    if (!isUserEligible) return `${plan?.role?.name}s Only!`;
    return "Subscribe Now!";
  };

  return (
    <div
      className="bg-[#0A1318] rounded-xl px-6 md:px-7 lg:px-8 xl:px-9 2xl:px-10 py-14 flex flex-col relative"
      data-aos="zoom-out"
    >
      {showCurrentPlanBadge && (
        <div className="bg-[#071218] rounded-[40px] px-3 py-2 absolute top-[-3%] left-[12%] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
          <p className="text-[#FFFFFF]">Current Plan</p>
        </div>
      )}
      <h3 className="text-light xl:text-[28px] lg:text-[24px] md:text-[20px] text-lg font-bold leading-[120%] font-Inter">
        {plan?.title}
      </h3>
      <p className="xl:text-[56px] lg:text-[52px] md:text-[40px] text-[36px] font-bold text-light font-Inter leading-[66px] tracking-[-0.56px] mt-2">
        ${plan?.price}
        <span className="text-light xl:text-xl text-lg font-medium leading-5">
          /{planPeriod}
        </span>
      </p>

      <h4 className="text-light text-lg md:text-xl font-Inter font-bold leading-5 mt-3 sm:mt-4 md:mt-5 lg:mt-6 xl:mt-7 2xl:mt-8">
        Full Price: ${plan?.fullPrice}
      </h4>

      <h4 className="text-light font-Inter font-bold leading-5 mt-3 sm:mt-4 md:mt-5 lg:mt-6 xl:mt-7 2xl:mt-8">
        Features:
      </h4>
      <ul className="text-secondary text-sm font-light mt-3 sm:mt-4 md:mt-5 lg:mt-6 space-y-4 mb-5 sm:mb-7 md:mb-9 lg:mb-12 xl:mb-14 2xl:mb-[74px]">
        {plan?.features.map((feature, i) => (
          <li
            key={i}
            className="flex items-center gap-4 text-light font-base text-base font-Inter"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              className="flex-shrink-0"
            >
              <g clipPath="url(#clip0_229_1513)">
                <path
                  d="M8 16.6392C12.4184 16.6392 16 13.0576 16 8.63916C16 4.22076 12.4184 0.63916 8 0.63916C3.5816 0.63916 0 4.22076 0 8.63916C0 13.0576 3.5816 16.6392 8 16.6392Z"
                  fill="#1A932E"
                />
                <path
                  d="M4.37939 9.15636L6.4482 11.2252L11.6202 6.05315"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_229_1513">
                  <rect
                    width="16"
                    height="16"
                    fill="white"
                    transform="translate(0 0.63916)"
                  />
                </clipPath>
              </defs>
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <button
        className={`btn btn-primary w-full font-Inter xl:text-lg lg:text-md text-sm font-semibold capitalize flex items-center justify-center
    ${
      isPlanSubscribed || hasActiveSubscriptionToPlan
        ? "border !border-[#0F283666] border-opacity-40 bg-[#ececec] text-[#1E1E1E]"
        : ""
    }
    ${disabledClass}
  `}
        disabled={disabledButton && user}
        onClick={handlePayment}
      >
        {getButtonText()}
      </button>
    </div>
  );
};

export default PlanCard;
