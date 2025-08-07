import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import visaCard from '../assets/visa-card.svg';

function Payment() {
  const { register, handleSubmit, watch, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log('Payment Data:', data);
    reset();
  };

  return (
    <div className="bg-[#071218] text-light h-max border-[0.75px] border-[#FCFEE833] rounded max-w-[800px] w-full">
      <h2 className="text-2xl font-semibold leading-9 px-8 pt-8">Payment</h2>
      <div className="bg-[#FCFEE833] my-8 h-[0.75px]"></div>

      <form
        className="flex flex-col gap-6 px-8 pb-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Current Payment Method */}
        <div className="flex items-center gap-2">
          <img src={visaCard} alt="icon" />
          <p className="text-sm sm:text-base lg:text-lg font-poppins leading-[26px] text-opacity-80 text-light">
            Your current payment method is Visa ending with 2819
          </p>
        </div>

        {/* Payment Type Selection */}
        <div className="flex items-center gap-3">
          <label className="text-base leading-6">Payment Type</label>

          <label className="btn border border-[#0F283666] border-opacity-40 w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base bg-[#F9FD9E] cursor-pointer">
            <input
              type="radio"
              value="card"
              {...register('paymentType')}
              className="hidden"
            />
            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#0F2836]">
              Debit or Credit Card
            </p>
          </label>

          <label className="btn border bg-[#FFFFFF] border-[#0F283666] border-opacity-40 w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-base cursor-pointer">
            <input
              type="radio"
              value="paypal"
              {...register('paymentType')}
              className="hidden"
            />
            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#0F2836]">
              PayPal
            </p>
          </label>
        </div>

        {/* Card Holder Name */}
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="name" className="text-left text-base leading-6">
            Card Holder Name
          </label>
          <input
            {...register('name')}
            type="text"
            id="name"
            placeholder="Enter cardholder name"
            className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
          />
        </div>

        {/* Card Number */}
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="number" className="text-left text-base leading-6">
            Card Number
          </label>
          <input
            {...register('number')}
            type="text"
            id="number"
            placeholder="1234 4567 1255 5842"
            className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
          />
        </div>

        {/* Expiry Date & CVV */}
        <div className="flex items-center justify-between gap-6">
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="date" className="text-left text-base leading-6">
              Expiry Date
            </label>
            <input
              {...register('date')}
              type="text"
              id="date"
              placeholder="05/07/2024"
              className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
            />
          </div>
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="cvv" className="text-left text-base leading-6">
              CVV
            </label>
            <input
              {...register('cvv')}
              type="text"
              id="cvv"
              placeholder="281"
              className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={() => navigate(-1)}
          type="submit"
          className="btn border bg-[#0F283666] text-light border-[#0F283666] border-opacity-40 w-full ml-auto sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded text-base"
        >
          <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-right text-light">
            Save Changes
          </p>
        </button>
      </form>
    </div>
  );
}

export default Payment;
