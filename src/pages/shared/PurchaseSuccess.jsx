import rightArrow from '@/assets/right-black-arrow.svg';
import successfulBox from '@/assets/successful-box.svg';
import { Link } from 'react-router';

function PurchaseSuccess() {
  return (
    <section className="flex-1 flex flex-col items-center mt-24 gap-6 text-white">
      <img
        src={successfulBox}
        alt=""
        className="w-24 h-24 sm:w-36 sm:h-36 mx-auto"
      />
      <h1 className="font-poppins text-2xl font-medium leading-">
        Thank you for shopping
      </h1>
      <p>Your order has been successfully placed and is now being processed.</p>
      <Link
        to={`/dashboard/yacht/my-profile/`}
        className="btn bg-[#F9FD9E] w-full sm:w-max px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base font-medium"
      >
        <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
          Go to my account
        </p>
        <img src={rightArrow} alt="" />
      </Link>
    </section>
  );
}

export default PurchaseSuccess;
