import React from 'react';
import { useNavigate, useParams } from 'react-router';
import downloadIcon from '../assets/download.svg';
import leftArrow from '../assets/left-arrow.svg';
import locationIcon from '../assets/light-location.svg';
import visaCard from '../assets/visa-card.svg';

export default function SubscriptionPaymentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Determine the base path
  const isSupplierDashboard = location.pathname.startsWith('/dashboard');

  const subscriptionPaymentData = isSupplierDashboard
    ? [
        {
          id: '100021',
          date: '26 sep, 2024',
          planName: 'Monthly Yacht Plan',
          paymentMethod: 'PayPal',
          status: 'Active',
        },
        {
          id: '100022',
          date: '26 sep, 2024',
          planName: 'Monthly Yacht Plan',
          paymentMethod: 'PayPal',
          status: 'Active',
        },
        {
          id: '100023',
          date: '26 sep, 2024',
          planName: 'Monthly Yacht Plan',
          paymentMethod: 'Credit Card',
          status: 'Active',
        },
        {
          id: '100024',
          date: '26 sep, 2024',
          planName: 'Monthly Yacht Plan',
          paymentMethod: 'PayPal',
          status: 'Expired',
        },
        {
          id: '100025',
          date: '26 sep, 2024',
          planName: 'Monthly Yacht Plan',
          paymentMethod: 'PayPal',
          status: 'Expired',
        },
        {
          id: '100026',
          date: '26 sep, 2024',
          planName: 'Monthly Yacht Plan',
          paymentMethod: 'Credit Card',
          status: 'Active',
        },
      ]
    : location.pathname.startsWith('/dashboard/supplier')
    ? [
        {
          id: '100021',
          date: '26 sep, 2024',
          planName: 'Monthly Supplier Plan',
          paymentMethod: 'PayPal',
          status: 'Active',
        },
        {
          id: '100022',
          date: '26 sep, 2024',
          planName: 'Monthly Supplier Plan',
          paymentMethod: 'PayPal',
          status: 'Active',
        },
        {
          id: '100023',
          date: '26 sep, 2024',
          planName: 'Monthly Supplier Plan',
          paymentMethod: 'Credit Card',
          status: 'Active',
        },
        {
          id: '100024',
          date: '26 sep, 2024',
          planName: 'Monthly Supplier Plan',
          paymentMethod: 'PayPal',
          status: 'Expired',
        },
        {
          id: '100025',
          date: '26 sep, 2024',
          planName: 'Monthly Supplier Plan',
          paymentMethod: 'PayPal',
          status: 'Expired',
        },
        {
          id: '100026',
          date: '26 sep, 2024',
          planName: 'Monthly Supplier Plan',
          paymentMethod: 'Credit Card',
          status: 'Active',
        },
      ]
    : location.pathname.startsWith('/dashboard/crew') && [
        {
          id: '100021',
          date: '26 sep, 2024',
          planName: 'Monthly Crew Plan',
          paymentMethod: 'PayPal',
          status: 'Active',
        },
        {
          id: '100022',
          date: '26 sep, 2024',
          planName: 'Monthly Crew Plan',
          paymentMethod: 'PayPal',
          status: 'Active',
        },
        {
          id: '100023',
          date: '26 sep, 2024',
          planName: 'Monthly Crew Plan',
          paymentMethod: 'Credit Card',
          status: 'Active',
        },
        {
          id: '100024',
          date: '26 sep, 2024',
          planName: 'Monthly Crew Plan',
          paymentMethod: 'PayPal',
          status: 'Expired',
        },
        {
          id: '100025',
          date: '26 sep, 2024',
          planName: 'Monthly Crew Plan',
          paymentMethod: 'PayPal',
          status: 'Expired',
        },
        {
          id: '100026',
          date: '26 sep, 2024',
          planName: 'Monthly Crew Plan',
          paymentMethod: 'Credit Card',
          status: 'Active',
        },
      ];
  const data = subscriptionPaymentData.find((data) => data.id === id);

  return (
    <div className="text-light bg-[#050E13] flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-6">
        <div className="flex gap-4 items-center">
          <img
            onClick={() => navigate(-1)}
            src={leftArrow}
            alt="icon"
            className="cursor-pointer w-5 h-5"
          />
          <p className="text-sm sm:text-base leading-6 font-normal">
            Back To Subscription Payment History
          </p>
        </div>
        <h1 className="text-lg sm:text-xl font-medium leading-[30px] text-[#B5BCC1]">
          Order History
        </h1>
      </div>
      <div className="flex gap-2 sm:gap-4 xl:gap-6 items-stretch w-full flex-wrap sm:flex-row flex-col">
        <div className="bg-[#071218] p-6 border-[0.75px] border-white border-opacity-10 flex flex-col gap-4 rounded-[4px]">
          <h2 className="text-lg font-medium leading-[26px] shrink-0">
            Prepared for
          </h2>
          <div className="flex flex-col gap-3">
            <p className="text-xs sm:text-sm leading-5 opacity-80 text-light shrink-0">
              Alexander Watson
            </p>
            <div className="flex items-center gap-2">
              <img src={locationIcon} alt="icon" />
              <p className="text-xs sm:text-sm leading-5 opacity-80 text-light shrink-0">
                Los Angeles, California
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#071218] p-6 border-[0.75px] border-white border-opacity-10 flex flex-col gap-4 rounded-[4px]">
          <h2 className="text-base sm:text-lg font-medium leading-[26px]">
            Prepared for
          </h2>
          <div className="flex flex-col gap-3">
            <p className="text-xs sm:text-sm leading-5 opacity-80 text-light">
              YACHTEASE
            </p>
            <div className="flex items-center gap-2">
              <img src={locationIcon} alt="icon" />
              <p className="text-xs sm:text-sm leading-5 opacity-80 text-light shrink-0">
                Los Angeles, California
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#071218] p-6 border-[0.75px] border-white border-opacity-10 flex flex-col gap-4 rounded-[4px]">
          <h2 className="text-base sm:text-lg font-medium leading-[26px]">
            Invoice
          </h2>
          <div className="flex items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-xs sm:text-sm leading-5 opacity-80 text-light shrink-0">
                {data.id}
              </p>
              <p className="text-xs sm:text-sm leading-5 opacity-80 text-light shrink-0">
                {data.date}
              </p>
            </div>
            <button className="btn text-xs flex items-center gap-2 px-0">
              <img src={downloadIcon} alt="icon" />
              <p className="text-xs sm:text-sm leading-5 opacity-80 text-light">
                Download
              </p>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#071218] p-8 border-[0.75px] border-white border-opacity-10 flex flex-col gap-12 rounded-[4px] w-full">
        <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium leading-9 flex items-center justify-between">
          <h1>Description</h1>
          <h1>Amount</h1>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
                Basic Plan - Monthly Subscription
              </h2>
              <p className="text-sm sm:text-base leading-6 opacity-70">
                For the period of 20 September , 2024 To 20 November , 2024
              </p>
            </div>
            <p className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
              $150.00
            </p>
          </div>
          <div className="text-base sm:text-lg lg:text-xl font-medium leading-[30px] flex items-center justify-between">
            <h1>Discount</h1>
            <h1>-$10.00</h1>
          </div>
          <div className="border-t border-dashed border-[#FCFEE8] border-opacity-80 my-4"></div>
          <div className="text-base sm:text-lg lg:text-xl font-medium leading-[30px] flex items-center justify-between">
            <h1>Total</h1>
            <h1>$140.00</h1>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-base sm:text-lg font-medium leading-[26px] text-light opacity-80">
          Invoice paid
        </h3>
        <div className="flex items-center gap-3">
          <img src={visaCard} alt="icon" className="w-8 sm:w-10 h-8 sm:h-10" />
          <p className="text-light opacity-80 text-xs sm:text-sm leading-6">
            Your recent payment for Subscription plan was successfully processed
            on June 20, 2018, using your Visa card ending in 2819. No further
            action is required
          </p>
        </div>
      </div>
    </div>
  );
}
