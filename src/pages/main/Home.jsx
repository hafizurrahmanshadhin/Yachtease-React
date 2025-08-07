import AdventureCTA from '@/components/home/AdventureCTA';
import BannerHome from '@/components/home/BannerHome';
import LatestArticles from '@/components/home/LatestArticles';
import MonthlyPricing from '@/components/home/MonthlyPricing';
import PerfectSolution from '@/components/home/PerfectSolution';
import Testimonial from '@/components/home/Testimonial';
import YachtFeatures from '@/components/home/YachtFeatures';
import YachtOperations from '@/components/home/YachtOperations';
import YearlyPricing from '@/components/home/YearlyPricing';

const Home = () => {
  return (
    <div>
      <BannerHome />
      <PerfectSolution />
      <YachtFeatures />
      <YachtOperations />
      <MonthlyPricing />
      <YearlyPricing />
      {/* <EarlyAccessSignup /> */}
      <LatestArticles />
      <Testimonial />
      <AdventureCTA title="Elevate Your Yachting World. Launch with Yachtease Today!" />
    </div>
  );
};

export default Home;
