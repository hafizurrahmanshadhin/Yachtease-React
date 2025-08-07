import { useAuth } from '@/hook/auth.hook';
import {
  useCreateSubscription,
  useGetSubscriptionPlans,
  useUpdateSubscription,
} from '@/hook/payment.hook';
// import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router';

function LifeTimePricing() {
  const { data } = useGetSubscriptionPlans();

  const headers = [
    'Limited Spots Available',
    'What You’ll Save!',
    'Offer End Date',
    'Essential Features',
    'Secure Data Storage',
    'Sales Platform',
    'Job Posting',
    'View Suppliers',
    'Initiate Chat on with anyone on Yachtease',
    'Profile & Contact Details Visible',
    'Yachtease Messager',
    'Personal Dashboard',
  ];

  const lifetimePricingPlans = data?.filter(
    (item) => item?.plan?.slug === 'lifetime'
  );

  const yachtLifetimePricingPlan = lifetimePricingPlans?.find(
    (item) => item?.role?.slug === 'yacht'
  );

  const supplierLifetimePricingPlan = lifetimePricingPlans?.find(
    (item) => item?.role?.slug === 'supplier'
  );

  const crewLifetimePricingPlan = lifetimePricingPlans?.find(
    (item) => item?.role?.slug === 'crew'
  );

  const freelancerLifetimePricingPlan = lifetimePricingPlans?.find(
    (item) => item?.role?.slug === 'freelancer'
  );

  const plans = [
    {
      ...yachtLifetimePricingPlan,
      name: 'Yachts',
      price: yachtLifetimePricingPlan?.feature?.plan_price,
      duration: 'Lifetime',
      features: {
        spotsAvailable: { text: 'Only ', value: 5, suffix: ' Yacht Spots' },
        save: {
          text: '',
          value: '$19,950',
          suffix: ' over 5 years at $3,990/year',
        },
        offerEnd: 'November 31, 2025',
        essentialFeatures: true,
        secureDataStorage: true,
        salesPlatform: false,
        jobPosting: true,
        viewSuppliers: true,
        chatWithAnyone: true,
        profile: false,
        yachtMessanger: true,
        personalDashboard: true,
      },
    },
    {
      ...supplierLifetimePricingPlan,
      name: 'Suppliers',
      price: supplierLifetimePricingPlan?.feature?.plan_price,
      duration: 'Lifetime',
      features: {
        spotsAvailable: { text: 'Only ', value: 50, suffix: ' Supplier Spots' },
        save: {
          text: '',
          value: '$4,950',
          suffix: ' over 5 years at $990/year',
        },
        offerEnd: 'November 31, 2025',
        essentialFeatures: true,
        secureDataStorage: true,
        salesPlatform: true,
        jobPosting: false,
        viewSuppliers: false,
        chatWithAnyone: false,
        profile: true,
        yachtMessanger: true,
        personalDashboard: true,
      },
    },
    {
      ...crewLifetimePricingPlan,
      name: 'Crew',
      price: crewLifetimePricingPlan?.feature?.plan_price,
      duration: 'Lifetime',
      features: {
        spotsAvailable: { text: 'Only ', value: 500, suffix: ' Crew Spots' },
        save: {
          text: '',
          value: '$1,450',
          suffix: ' over 5 years at $290/year',
        },
        offerEnd: 'November 31, 2025',
        essentialFeatures: true,
        secureDataStorage: true,
        salesPlatform: false,
        jobPosting: false,
        viewSuppliers: true,
        chatWithAnyone: false,
        profile: true,
        yachtMessanger: true,
        personalDashboard: true,
      },
    },
    {
      ...freelancerLifetimePricingPlan,
      name: 'Freelancers',
      price: freelancerLifetimePricingPlan?.feature?.plan_price,
      duration: 'Lifetime',
      features: {
        spotsAvailable: {
          text: 'Only ',
          value: 100,
          suffix: ' Freelancer Spots',
        },
        save: { text: '', value: '$950', suffix: ' over 5 years at $190/year' },
        offerEnd: 'November 31, 2025',
        essentialFeatures: true,
        secureDataStorage: true,
        salesPlatform: false,
        jobPosting: false,
        viewSuppliers: false,
        chatWithAnyone: false,
        profile: true,
        yachtMessanger: true,
        personalDashboard: true,
      },
    },
  ];

  return (
    <div className="section-gap">
      <div className="">
        <h1
          className="section-title max-w-[550px] w-full mx-auto"
          data-aos="zoom-out"
        >
          Exclusive <span className="highlight">Founders’ Deal</span> <br />
          Lock in Lifetime Access
        </h1>
        <p
          className="max-w-[842px] w-full mx-auto text-base md:text-lg font-Inter text-light leading-[30px] text-center mt-4"
          data-aos="zoom-out"
        >
          A limited-time offer for early adopters, available for the first 6
          months after launch. Users pay a one-time fee (two years of launch
          annual pricing) for lifetime access to standard features.
        </p>
        <p
          className="max-w-[842px] w-full mx-auto text-base md:text-lg lg:text-xl font-Inter text-primary leading-[30px] text-center mt-6"
          data-aos="zoom-out"
        >
          Hurry, Ends November 31, 2025!
        </p>
      </div>

      <div className="overflow-x-auto bg-[#0A1318] mt-10">
        <table className="table-auto border-collapse w-full text-left">
          <thead>
            <tr>
              <th className="p-4 md:p-5 lg:p-6 xl:p-7 border font-Inter border-[#e6e9f533] border-t-0 border-l-0 min-w-[220px] w-1/5">
                <div className="text-xs sm:text-sm md:text-base text-[#F9FD9E] px-3 py-1 rounded-[20px] border-[0.5px] border-[#F9FD9E] ml-auto w-fit whitespace-nowrap font-light">
                  Only two years’ launch pricing
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-light mt-4">
                  Lifetime Access
                </h3>
                <p className="text-sm font-medium leading-5 text-light mt-3">
                  One-time fee for lifetime access to core launch features
                  (excludes future premium add-ons).
                </p>
              </th>
              {plans.map((plan) => (
                <PlanCard key={plan?.id} plan={plan} />
              ))}
            </tr>
          </thead>
          <tbody>
            {headers?.map((header, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2 md:px-6 md:py-4 lg:py-5 lg:px-8 border border-[#e6e9f533] border-l-0 text-xs sm:text-sm lg:text-base xl:text-lg text-light font-medium leading-[26px] font-Inter">
                  {header}
                </td>
                {plans.map((plan, planIndex) => {
                  const featureKey = Object.keys(plan.features)[index];
                  const feature = plan.features[featureKey];

                  return (
                    <td
                      key={planIndex}
                      className="p-2 md:p-4 border border-[#e6e9f533] text-center"
                    >
                      {typeof feature === 'boolean' ? (
                        feature ? (
                          <div className="flex justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="21"
                              viewBox="0 0 20 21"
                              fill="none"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M11.6125 1.84517C10.6812 1.0591 9.3188 1.0591 8.38749 1.84517L7.53932 2.56106C7.14349 2.89516 6.65365 3.09807 6.1375 3.14172L5.03155 3.23524C3.81717 3.33794 2.85381 4.30131 2.75111 5.51568L2.65759 6.62163C2.61394 7.13778 2.41102 7.62762 2.07692 8.02347L1.36104 8.87162C0.574966 9.80293 0.574967 11.1653 1.36104 12.0966L2.07692 12.9448C2.41102 13.3406 2.61394 13.8305 2.65759 14.3466L2.75111 15.4526C2.85381 16.667 3.81717 17.6304 5.03155 17.733L6.1375 17.8265C6.65365 17.8703 7.14349 18.0731 7.53934 18.4073L8.38749 19.1231C9.3188 19.9091 10.6812 19.9091 11.6125 19.1231L12.4607 18.4073C12.8565 18.0731 13.3464 17.8703 13.8625 17.8265L14.9685 17.733C16.1829 17.6304 17.1462 16.667 17.2489 15.4526L17.3424 14.3466C17.3861 13.8305 17.589 13.3406 17.9231 12.9448L18.639 12.0966C19.425 11.1653 19.425 9.80293 18.639 8.87162L17.9231 8.02346C17.589 7.62762 17.3861 7.13778 17.3424 6.62163L17.2489 5.51568C17.1462 4.30131 16.1829 3.33794 14.9685 3.23524L13.8625 3.14172C13.3464 3.09807 12.8565 2.89516 12.4607 2.56106L11.6125 1.84517ZM14.546 8.77968C14.9854 8.34034 14.9854 7.62803 14.546 7.18869C14.1067 6.74934 13.3944 6.74934 12.955 7.18869L8.75054 11.3932L7.04604 9.68869C6.6067 9.24934 5.89439 9.24934 5.45505 9.68869C5.0157 10.128 5.0157 10.8403 5.45505 11.2797L7.95505 13.7796C8.39439 14.219 9.1067 14.219 9.54604 13.7796L14.546 8.77968Z"
                                fill="white"
                              />
                            </svg>
                          </div>
                        ) : (
                          <span></span>
                        )
                      ) : feature && typeof feature === 'object' ? (
                        <p className="text-sm font-medium font-Inter text-light leading-5">
                          {feature.text}
                          <span className="text-xl md:text-2xl lg:text-3xl font-bold">
                            {feature.value}
                          </span>
                          {feature.suffix}
                        </p>
                      ) : (
                        <p className="text-sm font-medium font-Inter text-light leading-5">
                          {feature}
                        </p>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* <div className="section-gap">
          <div className="container">
            <form className="gap-5 flex items-center justify-center lg:flex-row flex-col">
              <input
                type="email"
                className="px-4 sm:px-6 lg:px-10 py-2.5 rounded-full bg-inherit border text-base sm:text-xl lg:text-2xl text-light w-full lg:w-[30%]"
                placeholder="Your Email Address"
                data-aos="fade-right"
              />
              <button
                type="submit"
                className="btn px-4 sm:px-6 lg:px-10 py-2.5 rounded-full bg-inherit border border-primary text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl bg-primary w-full lg-[70%]"
                data-aos="fade-left"
              >
                Claim Your Exclusive Founders’ Deal Now – Lock in Lifetime
                Access Before It’s Gone!
              </button>
            </form>
          </div>
        </div> */}
    </div>
  );
}

function PlanCard({ plan }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { mutate: createSubscription, isPending: isCreatePending } =
    useCreateSubscription();
  const { mutate: updateSubscription, isPending: isUpdatePending } =
    useUpdateSubscription();

  const activePlan = user?.subscrioptions?.find(
    (subscription) => subscription.status === 'active'
  );

  const isPlanSubscribed = activePlan?.plan_feature_id == plan.id;
  const isUserSubscribed = !!activePlan?.plan_feature_id;
  const isUserEligible = user?.role_id === plan?.role?.id;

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
      navigate('/auth/login');
    }
  };

  return (
    <th className="p-4 md:p-5 lg:p-6 xl:p-7 font-Inter border border-[#e6e9f533] min-w-[220px] w-1/5 border-t-0">
      <h2 className="text-xl md:text-2xl lg:text-[28px] font-bold text-light leading-[120%] mb-1.5">
        {plan.name}
      </h2>
      <p className="text-2xl md:text-3xl lg:text-[40px] font-bold text-light mb-5">
        ${plan.price}
        <span className="text-sm text-light leading-5 font-medium ml-1">
          / {plan.duration}
        </span>
      </p>
      <button
        className={`btn btn-primary w-full font-Inter xl:text-lg lg:text-md text-sm font-semibold capitalize flex items-center justify-center ${
          (isCreatePending || isUpdatePending || !isUserEligible) &&
          user &&
          'opacity-60'
        } ${isPlanSubscribed && user && 'opacity-80'}`}
        disabled={
          (isCreatePending ||
            isUpdatePending ||
            isPlanSubscribed ||
            !isUserEligible) &&
          user
        }
        onClick={handlePayment}
      >
        {isPlanSubscribed && user && (
          <span className="inline-block mr-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="#1A932E"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 9L10.5 15.5L7 12"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="#1A932E"
                stroke="#1A932E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
        {user
          ? isPlanSubscribed
            ? 'Subscribed'
            : !isUserEligible
            ? `${plan?.role?.name}s Only!`
            : 'Subscribe Now!'
          : 'Subscribe Now!'}
      </button>
    </th>
  );
}

export default LifeTimePricing;
