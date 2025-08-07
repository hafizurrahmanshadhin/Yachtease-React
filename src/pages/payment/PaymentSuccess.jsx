import { ROLES } from '@/components/constant';
import { useAuth } from '@/hook/auth.hook';
import { LayoutDashboard } from 'lucide-react';
import { BiCreditCard } from 'react-icons/bi';
import { Link } from 'react-router';
import Button from '../../components/payment/Button';
import SuccessCheckmark from '../../components/payment/SuccessCheckMark';

export default function PaymentSuccess() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-secondaryDark flex flex-col items-center justify-center p-4">
      <div className="mb-6 animate-slide-up border border-light/10 rounded-lg">
        <div className="bg-secondaryDark rounded-2xl shadow-lg overflow-hidden max-w-3xl w-full transition-all duration-300 hover:shadow-xl">
          <div className="bg-gradient-to-br from-secondaryDark/70 via-secondaryDark/80 to-secondaryDark pt-12 pb-14 px-6 text-center relative overflow-hidden text-dark">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)] pointer-events-none"></div>
            <div className="relative">
              <div className="flex justify-center mb-6">
                <SuccessCheckmark />
              </div>
              <h1 className="text-light text-3xl font-bold mb-2">
                Payment Successful!
              </h1>
              <p className="text-light text-lg">
                Your payment has been processed
              </p>
            </div>
          </div>

          <div className="p-10">
            <div className="flex flex-col sm:flex-row-reverse gap-4">
              <Link to="/dashboard">
                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  icon={<LayoutDashboard size={24} />}
                  className="py-4 text-lg"
                >
                  Go to Dashboard
                </Button>
              </Link>
              <Link
                to={`/dashboard/${
                  ROLES[user?.role_id]
                }/my-profile/billing-information/`}
              >
                <Button
                  variant="outline"
                  fullWidth
                  size="lg"
                  icon={<BiCreditCard size={24} />}
                  className="py-4 text-lg"
                >
                  Billing Information
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <p className="text-light/50 max-w-md text-center animate-fade-in text-lg">
        A confirmation email has been sent to your inbox
      </p>
    </div>
  );
}
