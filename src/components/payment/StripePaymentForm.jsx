import deleteButton from '@/assets/delete.svg';
import { clearCart } from '@/redux/features/cartSlice';
import {
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

const StripePaymentForm = ({ clientSecret, setOpen }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handlePayment = async (e) => {
    setIsLoading(true);
    setMessage('');
    e.preventDefault();
    if (!stripe || !elements) return;

    // Call elements.submit() first as required by Stripe
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setMessage(submitError.message);
      setIsLoading(false);
      return;
    }

    const { error } = await stripe.confirmPayment({
      //`Elements` instance that was used to create the Payment Element
      elements,
      clientSecret,
      redirect: 'if_required',
    });

    if (error) {
      // This point will only be reached if there is an immediate error when
      // confirming the payment. Show error to your customer (for example, payment
      // details incomplete)
      setMessage(error.message);
    } else {
      // Payment successful - clear the cart
      dispatch(clearCart());
      navigate('/dashboard/yacht/purchase-success');
      // Your customer will be redirected to your `return_url`. For some payment
      // methods like iDEAL, your customer will be redirected to an intermediate
      // site first to authorize the payment, then redirected to the `return_url`.
    }
    setIsLoading(false);
  };

  return (
    <>
      <form onSubmit={handlePayment}>
        <div className="flex items-center justify-between py-4 mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold leading-9">
            Card Information
          </h1>
          <img
            src={deleteButton}
            alt="Close"
            className="cursor-pointer w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6"
            onClick={() => setOpen(false)}
          />
        </div>
        <div className="bg-[#0F2836] bg-opacity-40 p-4 rounded-lg text-light mb-4">
          <PaymentElement />
        </div>

        <button
          className="btn bg-[#F9FD9E] w-full px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base font-medium"
          disabled={!stripe || isLoading}
        >
          <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
            {isLoading ? 'Processing...' : 'Pay Now'}
          </p>
        </button>

        {message && <p className="text-red-400">{message}</p>}
      </form>
    </>
  );
};

export default StripePaymentForm;
