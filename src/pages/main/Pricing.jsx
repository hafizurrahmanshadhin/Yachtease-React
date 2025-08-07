import AdventureCTA from '@/components/home/AdventureCTA';
import LifeTimePricing from '@/components/pricing/LifeTimePricing';
import MonthlyPricing from '@/components/pricing/MonthlyPricing';
import YearlyPricing from '@/components/pricing/YearlyPricing';

const Pricing = () => {
  return (
    <section className="container overflow-hidden">
      {/* <JoinBetaTesting /> */}
      <LifeTimePricing />
      <MonthlyPricing />
      <YearlyPricing />
      <AdventureCTA title="Your Trusted Partner in Simplified Yachting Solutions." />
    </section>
  );
};

export default Pricing;
