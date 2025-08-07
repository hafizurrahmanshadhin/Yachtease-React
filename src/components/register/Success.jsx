import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import logo from '../../assets/logo.png';
import icon from '../../assets/success.svg';
import { useAuth } from '../../hook/auth.hook';

const Success = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();

  if (state?.from !== 'verify') {
    return <Navigate to="/" />;
  }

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

      <div className="flex-1 h-full flex items-center justify-center">
        <div className="max-w-[610px] w-full p-3 flex flex-col items-center">
          <p className="text-lg sm:text-xl md:text-2xl lg:text-[28px] text-light font-Inter text-center">
            Congratulations{' '}
            <span className="capitalize">{user?.first_name}</span>, your email
            address is verified and your account is set up!
          </p>
          <div className="max-w-[100px] sm:max-w-[150px] md:max-w-[200px] lg:max-w-[216px] w-full my-4 md:mb-6">
            <img className="w-full h-full object-cover" src={icon} alt="icon" />
          </div>

          <Link
            to="/auth/choose-plan"
            className="btn btn-primary rounded-lg w-full max-w-[216px] text-center"
          >
            Done
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
