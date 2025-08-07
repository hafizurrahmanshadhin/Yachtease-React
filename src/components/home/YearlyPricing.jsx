import { useGetSubscriptionPlans } from '@/hook/payment.hook';
import PlanCard from './PlanCard';

const YearlyPricing = () => {
  const { data } = useGetSubscriptionPlans();

  const yearlyPricingPlans = data
    ?.filter((item) => item?.plan?.slug === 'yearly')
    .map((item) => ({
      ...item,
      title: item?.feature?.plan_name,
      price: item?.feature?.plan_price,
      fullPrice: item?.feature?.plan_full_price,
      duration: 'year',
      action: 'Join Now!',
      features: ['30 Day Free Trial', 'Annual Pricing Options'],
      additionalFeatures: [
        'Advanced Analytics',
        'Multi-Currency Support',
        'API Integration',
        'Customizable Dashboard',
        'Dedicated Account Manager',
      ],
    }));

  return (
    <>
      {yearlyPricingPlans.length > 0 && (
        <div className="section-gap">
          <div className="container overflow-hidden">
            <div className="max-w-[1177px] mx-auto w-full">
              <h3
                className="text-2xl md:text-3xl lg:text-4xl text-white text-center font-bold"
                data-aos="fade-up"
              >
                <span className="highlight font-bold text-shadow-custom">
                  Annual
                </span>{' '}
                Launch Pricing
              </h3>
              <p
                className="text-white text-xl md:text-2xl font-bold text-center mt-1"
                data-aos="fade-up"
              >
                Your Yachting Solution, Free for 30 Days!
              </p>
              <p
                className="text-white text-xl md:text-2xl font-bold text-center mt-5 md:mt-7 lg:mt-10"
                data-aos="fade-up"
              >
                Launch Pricing Available for a Limited Time - Full Pricing
                Applies After August 31, 2025. Try Any Plan Free for 30 Days!
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
              {yearlyPricingPlans?.map((plan, index) => (
                <PlanCard key={index} plan={plan} index={index} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default YearlyPricing;
