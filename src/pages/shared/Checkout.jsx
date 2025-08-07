import deleteButton from '@/assets/blackCross.svg';
import DeleteIcon from '@/assets/deleteIcon.svg';
import editButton from '@/assets/edit.svg';
import note from '@/assets/important-note.svg';
import minusButton from '@/assets/minus.svg';
import productImage from '@/assets/productImage.svg';
import whiteLine from '@/assets/white-line.svg';
import plusButton from '@/assets/white-plus.svg';
import StripePaymentForm from '@/components/payment/StripePaymentForm';
import PostSuccessfulModal from '@/components/PostSuccessfulModal';
import { useAuth } from '@/hook/auth.hook';
import { useCreateProductPayment } from '@/hook/payment.hook';
import { removeFromCart, updateQuantity } from '@/redux/features/cartSlice';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';

// Initialize Stripe (you'll need to replace with your actual publishable key)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function Checkout() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const cartItems = useSelector((state) => state.cart.items)?.filter(
    (item) => item.user_id === user?.id
  );
  const {
    mutate: createPayment,
    isPending: isCreatePaymentPending,
    open,
    setOpen,
    clientSecret,
  } = useCreateProductPayment();

  const handleDeleteModal = (item) => {
    setItemToDelete(item);
    setShowSuccess(true);
  };

  const handleCloseModal = () => {
    setShowSuccess(false);
    setItemToDelete(null);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      dispatch(removeFromCart(itemToDelete));
    }
    handleCloseModal();
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(
        updateQuantity({
          id: itemId,
          quantity: newQuantity,
          user_id: user?.id,
        })
      );
    }
  };

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  const options = {
    clientSecret,
    appearance: {
      theme: 'flat',
      variables: { colorPrimaryText: '#262626' },
    },
    layout: {
      type: 'accordion',
      defaultCollapsed: false,
      radios: true,
      spacedAccordionItems: false,
    },
  };

  return (
    <>
      {open && clientSecret && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#050E13] bg-opacity-50 z-60 transform transition-all ease-out duration-300 text-light z-[15]">
          <PostSuccessfulModal width="max-w-[400px]">
            <Elements stripe={stripePromise} options={options}>
              <StripePaymentForm
                clientSecret={clientSecret}
                setOpen={setOpen}
              />
            </Elements>
          </PostSuccessfulModal>
        </div>
      )}
      <section className=" flex flex-col gap-6 text-white">
        <div className="pt-6 flex items-center justify-between w-full sm:w-[65%]">
          <h1 className="dashboard-page-title mb-4">Shipping & Billing</h1>
          <div className="flex items-center gap-2">
            <img src={editButton} alt="" className="w-4 sm:w-6 h-4 sm:h-6" />
            <p className="text-sm">Edit</p>
          </div>
        </div>

        {showSuccess && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60 transform transition-all ease-out duration-300">
            <PostSuccessfulModal>
              <div className="flex justify-end">
                <img
                  src={deleteButton}
                  alt="Close"
                  className="cursor-pointer"
                  onClick={handleCloseModal}
                />
              </div>
              <div className="flex flex-col items-center gap-6 text-center mb-4">
                <div className="w-10 h-10 rounded-full bg-[#FF5252] bg-opacity-10 flex items-center justify-center">
                  <img src={DeleteIcon} alt="icon" />
                </div>
                <div>
                  <h1 className="text-xl leading-6 text-light mb-2">
                    Remove Item from Cart
                  </h1>
                  <p className="text-base leading-6 text-light">
                    Are you sure you want to remove this item?
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3 max-width-[60%] w-full">
                  <button
                    onClick={handleCloseModal}
                    className="btn bg-[#B5BCC1] w-full sm:w-max px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base font-medium"
                  >
                    <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
                      Cancel
                    </p>
                  </button>
                  <button
                    onClick={handleConfirmDelete}
                    className="btn bg-[#F9FD9E] w-full sm:w-max px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base font-medium"
                  >
                    <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
                      Remove
                    </p>
                  </button>
                </div>
              </div>
            </PostSuccessfulModal>
          </div>
        )}

        <div className="w-full md:w-[65%]">
          <img src={whiteLine} alt="" className="w-full" />
        </div>

        {cartItems.length > 0 ? (
          <div className="flex items-start flex-col md:flex-row gap-8 justify-between">
            <div className="w-full md:basis-[65%] flex flex-col gap-6">
              <div className="w-full md:basis-[65%] flex flex-col gap-6">
                <div className="w-full gap-1 sm:gap-2 flex flex-col p-3 border border-white border-opacity-30 rounded-sm bg-[#071218]">
                  <h3 className="text-lg font-semibold line-6">{user?.name}</h3>
                  <p className="text-sm font-semibold line-6 text-white text-opacity-70">
                    {user?.location || user?.profile?.location}
                  </p>
                  <p className="text-sm font-semibold line-6 text-white text-opacity-70">
                    {user?.phone_number || user?.profile?.phone_number}
                  </p>
                  <p className="text-sm font-semibold line-6 text-white text-opacity-70">
                    {user?.email || user?.profile?.email}
                  </p>
                </div>
              </div>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="w-full gap-2 sm:gap-6 xl:gap-8 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2 sm:gap-6 xl:gap-8">
                    <div className="aspect-[129/129] h-[89px] md:min-h-[129px] cursor-pointer basis-1/4 bg-[#0F2836] bg-opacity-40 rounded-lg py-2 flex items-center justify-center">
                      {item.images && item.images.length > 0 ? (
                        <img
                          src={item.images[0].url}
                          alt={item.product_name}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <img
                          src={productImage}
                          alt=""
                          className="mx-auto w-6"
                        />
                      )}
                    </div>
                    <div className="flex flex-col gap-1 md:gap-3">
                      <h2 className="font-poppins text-sm sm:text-base lg:text-lg xl:text-xl font-medium leading-9 text-[#FFF]">
                        {item.product_name}
                      </h2>
                      <p className="font-poppins text-xs md:text-sm font-semibold leading-6 text-[#B5BCC1]">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4">
                    <div className="p-1 sm:py-2 sm:px-5 bg-[#0F2836] bg-opacity-40 border-[] border-opacity-40 rounded-lg flex items-center justify-between gap-4 w-max">
                      <img
                        src={minusButton}
                        alt="Decrease quantity"
                        className="cursor-pointer shrink-0"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                      />
                      <p className="text-white">{item.quantity}</p>
                      <img
                        src={plusButton}
                        alt="Increase quantity"
                        className="cursor-pointer shrink-0"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                      />
                    </div>
                    <div
                      className="p-2 bg-[#FFF] rounded-md btn cursor-pointer"
                      onClick={() =>
                        handleDeleteModal({ ...item, user_id: user?.id })
                      }
                    >
                      <img
                        src={deleteButton}
                        alt="Remove item"
                        className="w-3 sm:w-5 h-3 sm:h-5"
                      />
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 p-4">
                <img src={note} alt="" />
                <p className="text-opacity-80 text-white font-poppins text-xs font-normal leading-4">
                  Delivery is the responsibility of each individual supplier.
                </p>
              </div>
            </div>
            <div className="basis-full sm:basis-[30%] p-3">
              <h2 className="text-white mb-6 lg:mb-8 font-poppins text-xl font-normal leading-6">
                Order Summary
              </h2>
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between text-white">
                  <p className="text-[#DBDFE1] text-opacity-60 font-poppins text-sm font-medium leading-5">
                    Subtotal (
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)}{' '}
                    items)
                  </p>
                  <p>${subtotal.toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between text-white">
                  <p className="text-[#DBDFE1] text-opacity-60 font-poppins text-sm font-medium leading-5">
                    Shipping:{' '}
                  </p>
                  <p>Free</p>
                </div>
                <div className="flex items-center justify-between text-white">
                  <p className="text-[#DBDFE1] text-opacity-60 font-poppins text-sm font-medium leading-5">
                    Tax:{' '}
                  </p>
                  <p>${tax.toFixed(2)}</p>
                </div>
                <div className="w-full md:w-[26%]">
                  <img src={whiteLine} alt="" className="w-full" />
                </div>
                <div className="flex items-center justify-between text-white">
                  <p className="text-[#DBDFE1] text-opacity-60 font-poppins text-sm font-medium leading-5">
                    Total
                  </p>
                  <p>${total.toFixed(2)}</p>
                </div>
                {/* <StripePaymentForm
                onPaymentSuccess={() => {
                  // Handle successful payment
                  console.log('Payment successful!');
                }}
                onPaymentError={(error) => {
                  console.error('Payment error:', error);
                }}
              /> */}
                <button
                  type="button"
                  onClick={() => {
                    createPayment({
                      product_ids: cartItems?.map((item) => item.id),
                      quantity: cartItems?.map((item) => item.quantity),
                    });
                  }}
                  disabled={isCreatePaymentPending}
                  className="btn bg-[#F9FD9E] w-full px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base font-medium"
                >
                  <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
                    {isCreatePaymentPending ? 'Processing...' : 'Pay Now'}
                  </p>
                </button>

                <Link
                  to="/dashboard/yacht/suppliers"
                  className="font-poppins text-sm font-medium leading-5 text-white text-center"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-white text-center py-10">
            <p>Your cart is empty</p>
          </div>
        )}
      </section>
    </>
  );
}

export default Checkout;
