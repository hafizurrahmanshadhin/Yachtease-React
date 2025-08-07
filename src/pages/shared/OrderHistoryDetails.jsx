import dateIcon from '@/assets/date-icon.svg';
import downloadIcon from '@/assets/download.svg';
import leftArrow from '@/assets/left-arrow.svg';
import locationIcon from '@/assets/location.svg';
import mail from '@/assets/message.svg';
import phone from '@/assets/phone.svg';
import productImage from '@/assets/productImage.svg';
import successIcon from '@/assets/success-order.svg';
import visaCard from '@/assets/visa-card.svg';
import { useNavigate, useParams } from 'react-router';

const orderedProduct = [
  {
    id: 1,
    productImage: productImage,
    productName: 'Yacht Wash',
    quantity: 2,
    price: '12.00',
  },
  {
    id: 2,
    productImage: productImage,
    productName: 'Yacht Wash',
    quantity: 4,
    price: '14.00',
  },
  {
    id: 3,
    productImage: productImage,
    productName: 'Yacht Wash',
    quantity: 3,
    price: '13.00',
  },
  {
    id: 4,
    productImage: productImage,
    productName: 'Yacht Wash',
    quantity: 4,
    price: '10.00',
  },
  {
    id: 5,
    productImage: productImage,
    productName: 'Yacht Wash',
    quantity: 2,
    price: '16.00',
  },
  {
    id: 6,
    productImage: productImage,
    productName: 'Yacht Wash',
    quantity: 4,
    price: '20.00',
  },
];

function OrderHistoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div className="text-light bg-[#050E13] flex flex-col gap-6 w-full">
      <div className="flex gap-4 items-center">
        <img
          onClick={() =>
            navigate('/dashboard/yacht/my-profile/payment-history', {
              state: { activeTab: 'Order History' },
            })
          }
          src={leftArrow}
          alt="icon"
          className="cursor-pointer"
        />
        <p className="text-sm sm:text-base leading-6 font-normal">
          Back to Orders History
        </p>
      </div>
      <div className="flex gap-2 sm:gap-4 xl:gap-6 items-stretch w-full flex-wrap sm:flex-row flex-col">
        <div className=" bg-[#071218] p-4 lg:p-6 border-[0.75px] border-white border-opacity-10 flex flex-col justify-between gap-4 rounded-[4px]">
          <h2 className="text-base sm:text-lg font-medium leading-[26px] shrink-0">
            Order Status
          </h2>
          <div className="flex items-center gap-2">
            <img src={successIcon} alt="icon" />
            <p className="text-sm leading-5 ">Delivered</p>
          </div>
        </div>
        <div className="bg-[#071218] p-4 lg:p-6 border-[0.75px] border-white border-opacity-10 flex flex-col  justify-between gap-4 rounded-[4px]">
          <h2 className="text-base sm:text-lg font-medium leading-[26px] shrink-0">
            Order Date
          </h2>
          <div className="flex items-center gap-2">
            <img src={dateIcon} alt="icon" />
            <p className="text-sm leading-5 shrink-0">20 Sep, 2024</p>
          </div>
        </div>
        <div className="bg-[#071218] p-4 lg:p-6 border-[0.75px] border-white border-opacity-10 flex flex-col justify-between gap-4 rounded-[4px]">
          <h2 className="text-base sm:text-lg font-medium leading-[26px] shrink-0">
            Delivery Date
          </h2>
          <div className="flex items-center gap-2">
            <img src={dateIcon} alt="icon" />
            <p className="text-sm leading-5 shrink-0">26 Sep, 2024</p>
          </div>
        </div>
        <div className=" bg-[#071218] p-4 lg:p-6 border-[0.75px] border-white border-opacity-10 flex flex-col justify-between gap-4 rounded-[4px]">
          <h2 className="text-base sm:text-lg font-medium leading-[26px] shrink-0">
            Invoice
          </h2>
          <div className="flex items-center justify-between gap-6">
            <p className="text-sm leading-5 ">#200012</p>
            <button className="btn text-xs flex items-center gap-2 px-0">
              <img src={downloadIcon} alt="icon" />
              <p className="text-sm leading-5">Download</p>
            </button>
          </div>
        </div>
      </div>
      <div className="flex justify-between flex-col xl:flex-row gap-8">
        <div className="basis-[70%] bg-[#071218] p-8 border-[0.75px] border-white border-opacity-10 flex flex-col gap-8 rounded-[4px] w-full">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-medium leading-9 flex items-center justify-between">
            Orders Details : #100021
          </h1>
          <div className="w-full overflow-x-auto scrollbar-custom">
            <table className="min-w-full">
              <thead className=" border-t-[0.75px] border-b-[0.75px] border-[#FCFEE833]">
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                  PRODUCT
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                  QUANTITY
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                  PRICE
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-right">
                  TOTAL
                </td>
              </thead>
              <tbody>
                {orderedProduct.map((data, idx) => (
                  <tr key={idx}>
                    <td className="flex items-center gap-3 px-2 py-4 sm:p-4 lg:p-6">
                      <div className="px-[10px] py-[12px] w-16 h-16 rounded-[4px] bg-[rgba(15,40,54,0.40)]">
                        <img
                          src={data.productImage}
                          alt="poroduct image"
                          className="w-full h-full"
                        />
                      </div>
                      <p className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto">
                        {data.productName}
                      </p>
                    </td>
                    <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                      {data.quantity}
                    </td>
                    <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                      ${data.price}
                    </td>
                    <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right">
                      ${data.quantity * data.price}
                    </td>
                  </tr>
                ))}
                <tr
                  colSpan={4}
                  className="border-t border-dashed border-[#FCFEE8] border-opacity-80 my-4"
                ></tr>
                <tr>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 "
                  >
                    Subtotal
                  </td>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right"
                  >
                    $100.00
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6"
                  >
                    Shipping
                  </td>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right"
                  >
                    $10.00
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6"
                  >
                    Discount
                  </td>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right"
                  >
                    $00.00
                  </td>
                </tr>
                <tr
                  colSpan={4}
                  className="border-t border-dashed border-[#FCFEE8] border-opacity-80 my-4"
                ></tr>
                <tr>
                  <td
                    colSpan={2}
                    className="text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6"
                  >
                    Total
                  </td>
                  <td
                    colSpan={2}
                    className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right"
                  >
                    $110.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="basis-[30%] flex flex-col gap-6">
          <div className="bg-[#071218] p-4 border-[0.75px] border-white border-opacity-10 flex flex-col gap-4 rounded-[4px] w-full">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-medium leading-9 flex items-center justify-between">
              Shipping Information
            </h1>
            <div className="flex flex-col gap-4">
              <h4 className="text-base leading-6">Floyd Miles</h4>
              <div className="flex items-center gap-2 shrink-0">
                <img src={locationIcon} alt="icon" />
                <p className="text-sm leading-5 text-light opacity-80">
                  3891 Ranchview Dr. Richardson, California 62639
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={phone} alt="icon" />
                <p className="text-sm leading-5 text-light opacity-80">
                  (239) 555-0108
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src={mail} alt="icon" />
                <p className="text-sm leading-5 text-light opacity-80">
                  floydmiles@example.com
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#071218] p-4 border-[0.75px] border-white border-opacity-10 flex flex-col gap-4 rounded-[4px] w-full">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-medium leading-9 flex items-center justify-between">
              Payment Information
            </h1>
            <div className="flex flex-col gap-2">
              <h2 className="text-base leading-6">Payment Method</h2>
              <div className="flex items-center gap-2">
                <img src={visaCard} alt="icon" />
                <p className="text-sm leading-5 text-light opacity-80">
                  {' '}
                  Visa ending with 2819
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderHistoryDetails;
