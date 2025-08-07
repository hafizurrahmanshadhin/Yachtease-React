import { useAuth } from '@/hook/auth.hook';
import AdventureCTA from '../../components/home/AdventureCTA';
import Testimonial from '../../components/home/Testimonial';
import Choose from '../../components/solution/Choose';
import Services from '../../components/solution/Services';
import SolutionBanner from '../../components/solution/SolutionBanner';
import Steps from '../../components/solution/Steps';

const Solution = () => {
  const { user } = useAuth();
  return (
    <div>
      <SolutionBanner />
      <Services />
      <Steps />
      <Choose />
      <Testimonial />
      {!user && (
        <AdventureCTA title="Sign up with Yachtease and Unlock a World of Unparalleled Yachting Opportunities!" />
      )}
    </div>
  );
};

export default Solution;
