import mastercard from '@/assets/mastercard.png';
import visaCard from '@/assets/visa-card.svg';
import CancelSubscription from '@/components/CancelSubscription';
import { useAuth } from '@/hook/auth.hook';
import { useGetMySubscriptions } from '@/hook/payment.hook';
import { useChangePaymentMethod } from '@/hook/yacht-profile.hook';
import { cn } from '@/lib/utils';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function BillingInformation() {
  //   const [selected, setSelected] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: mySubscription } = useGetMySubscriptions();
  const { mutate: changePaymentMethod, isPending: isPaymentMethodChanging } =
    useChangePaymentMethod();

  // Helper function to get base path based on current location
  const getBasePath = () => {
    if (pathname.startsWith('/dashboard/yacht')) return '/dashboard/yacht';
    if (pathname.startsWith('/dashboard/supplier'))
      return '/dashboard/supplier';
    if (pathname.startsWith('/dashboard/crew')) return '/dashboard/crew';
    return '/dashboard/freelancer';
  };

  // Helper function to format plan name
  const formatPlanName = () => {
    const planPeriod = mySubscription?.plan_feature?.plan?.slug;
    const planName = mySubscription?.plan_feature?.feature?.plan_name;

    if (!planPeriod || !planName) return 'Plan';

    const planNameFormatted =
      planName[0].toUpperCase() + planName.slice(1).toLowerCase();
    const periodFormatted =
      planPeriod[0].toUpperCase() + planPeriod.slice(1).toLowerCase();

    return `${periodFormatted} ${planNameFormatted} Plan`;
  };

  // Helper function to calculate next billing date
  const getNextBillingDate = (startedAt, planSlug) => {
    if (!startedAt) return 'N/A';

    if (planSlug === 'monthly') {
      const nextMonth = new Date(startedAt);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      return nextMonth.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } else if (planSlug === 'yearly') {
      const nextYear = new Date(startedAt);
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      return nextYear.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    }
    return 'N/A';
  };

  // Helper function to render plan information
  const renderPlanInfo = () => {
    return mySubscription?.plan_feature?.plan?.slug === 'lifetime'
      ? 'Lifetime Access - No Recurring Charges'
      : mySubscription?.plan_feature?.plan?.slug === 'monthly'
      ? `${formatPlanName()}, $${mySubscription?.plan_feature?.feature?.plan_price?.toFixed(
          2
        )} Per Month`
      : mySubscription?.plan_feature?.plan?.slug === 'yearly'
      ? `${formatPlanName()}, $${mySubscription?.plan_feature?.feature?.plan_price?.toFixed(
          2
        )} Per Year`
      : 'Plan details not available';
  };

  // Helper function to render billing information
  const renderBillingInfo = () => {
    if (
      !mySubscription?.plan_feature?.feature ||
      !mySubscription?.plan_feature?.plan
    ) {
      return 'No active subscription found';
    }

    const { plan_feature } = mySubscription;
    const planSlug = plan_feature.plan.slug;
    const price = plan_feature.feature.plan_price;
    const startedAt = mySubscription.started_at
      ? new Date(mySubscription.started_at)
      : null;

    if (planSlug === 'lifetime') {
      return 'You have a lifetime subscription. No further charges will be made.';
    }

    if (!startedAt) {
      return `You will be charged $${price.toFixed(2)}`;
    }

    const nextBillingDate = getNextBillingDate(startedAt, planSlug);
    return `You will be charged $${price.toFixed(2)} on ${nextBillingDate}`;
  };

  // Event handlers
  const handleNavigate = () => {
    const basePath = getBasePath();
    const targetedPaymentPath = `${basePath}/my-profile/billing-information/payment`;
    navigate(targetedPaymentPath);
  };

  //   const handleToggle = () => setSelected(!selected);

  // Computed values
  const basePath = getBasePath();
  const targetPath = `${basePath}/my-profile/billing-information/choose-plan`;

  return (
    <div className="bg-[#071218] text-light w-full h-max border-[0.75px] border-[#FCFEE833] rounded overflow-auto">
      {/* Header */}
      <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9 px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8">
        Subscription
      </h2>
      <div className="bg-[#FCFEE833] my-4 sm:my-6 lg:my-8 h-[0.75px]"></div>

      {/* Content */}
      <div className="w-full overflow-x-auto scrollbar-custom">
        <div className="flex flex-col gap-8 lg:gap-12 px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8 min-w-max">
          {/* Current Plan Section */}
          <div className="grid grid-cols-3 items-center">
            <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold leading-7">
              Your Current Plan
            </h2>
            <p className="text-sm lg:text-base leading-6 text-opacity-80 text-light shrink-0">
              {renderPlanInfo()}
            </p>
            <Link to={targetPath}>
              <p className="text-sm sm:text-base leading-6 text-opacity-80 text-light text-right">
                Change Plan
              </p>
            </Link>
          </div>

          {/* Billing Cycle Section */}
          <div className="grid grid-cols-3 items-center">
            <h2 className="basis-[40%] text-sm sm:text-base md:text-lg xl:text-xl font-semibold leading-7">
              Billing Cycle
            </h2>
            <div className="basis-1/2 flex flex-col gap-2">
              <p className="text-sm lg:text-base font-poppins leading-[26px] text-opacity-80 text-light shrink-0">
                {renderBillingInfo()}
              </p>

              {/* Automatic Renewal Checkbox */}
              {/* <div
                className="flex items-center gap-2 w-fit"
                onClick={handleToggle}
              >
                <div
                  className={`w-4 lg:w-5 h-4 lg:h-5 flex items-center justify-center rounded cursor-pointer transition-all duration-300 border border-[#F9FD9E] ${
                    selected ? 'bg-[#F9FD9E]' : 'bg-transparent'
                  }`}
                >
                  {selected ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="black"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F9FD9E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </div>
                <p className="text-sm lg:text-base font-poppins leading-[26px] text-opacity-80 text-light shrink-0">
                  Enable automatic renewal
                </p>
              </div> */}
            </div>
          </div>

          {/* Payment Information Section */}
          {user?.isSubscribed && (
            <div className="grid grid-cols-3 gap-3 items-center">
              <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold leading-7 shrink-0">
                Payment Information
              </h2>
              <div className="flex items-center gap-2">
                <img
                  src={
                    mySubscription?.card_brand === 'visa'
                      ? visaCard
                      : mySubscription?.card_brand === 'mastercard'
                      ? mastercard
                      : visaCard
                  }
                  alt="icon"
                  className="w-8 sm:w-10"
                />
                <p className="text-sm sm:text-base lg:text-lg font-poppins leading-[26px] text-opacity-80 text-light capitalize">
                  {mySubscription?.card_brand} ending with{' '}
                  {mySubscription?.card_last4}
                </p>
              </div>
              <div className="flex items-center justify-end">
                <button
                  onClick={() => changePaymentMethod(user?.stripe_customer_id)}
                  disabled={isPaymentMethodChanging}
                  className={cn(
                    'text-sm sm:text-base font-poppins leading-6 text-opacity-80 hover:underline text-light text-right cursor-pointer',
                    {
                      'opacity-60': isPaymentMethodChanging,
                    }
                  )}
                >
                  Change Method
                </button>
              </div>
            </div>
          )}

          {/* Cancel Subscription Section */}
          {user?.isSubscribed && (
            <div className="grid grid-cols-3 items-center">
              <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold leading-7">
                Cancel
              </h2>
              <CancelSubscription />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BillingInformation;
