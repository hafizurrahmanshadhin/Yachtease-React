import { Link } from "react-router";
import searchIcon from "../assets/search.svg";
import { useGetYachtOrders } from "@/hook/yacht-suppliers.hook";
import { formatDateTime } from "@/lib/utils";
import { useState } from "react";
import Pagination from "./Pagination";

function OrderHistory() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data: orderData, isLoading } = useGetYachtOrders({ search, page });

  const orders = orderData?.data?.data || [];
  const totalItems = orderData?.data?.total || 0;
  const totalPages = orderData?.data?.last_page || 1;

  console.log(orders);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <>
      <div className="overflow-auto w-full bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(7,18,24,0.2)] border-[0.75px] border-white border-opacity-10 flex flex-col rounded">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between space-y-2 p-4 lg:p-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
            Order History
          </h2>
          <div className="relative cursor-pointer">
            <label className="flex items-center gap-3 rounded-lg border border-white border-opacity-20 px-3 sm:px-6 py-3 w-full max-w-[412px] bg-[#091820]">
              <img src={searchIcon} alt="icon" />
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={handleSearch}
                className="w-full border-none outline-none bg-inherit text-sm font-Inter text-[#7D8592]"
              />
            </label>
          </div>
        </div>
        <div className="w-full overflow-x-auto scrollbar-custom">
          <table className="w-full">
            <thead className=" border-t-[0.75px] border-b-[0.75px] border-[#FCFEE833]">
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                Order ID
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                DATE
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase whitespace-nowrap">
                Items
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase whitespace-nowrap">
                Amount
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase whitespace-nowrap">
                PAYMENT METHOD
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase flex items-center justify-center ">
                STATUS
              </td>
            </thead>
            <tbody className="">
              {orders?.map((data, idx) => (
                <tr key={idx}>
                  <td className="text-sm sm:text-base font-normal leading-6 underline decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6">
                    <Link
                      to={`/dashboard/yacht/my-profile/payment-history/order-history-details/${data.id}`}
                    >
                      #{data?.id}
                    </Link>
                  </td>
                  <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                    {formatDateTime(data?.created_at)}
                  </td>
                  <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                    {data?.items?.length} items
                  </td>
                  <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                    {data.total}
                  </td>
                  <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6">
                    {data.paymentMethod || "Credit Card"}
                  </td>
                  <td
                    className={`text-sm font-normal leading-5 decoration-solid decoration-auto underline-offset-auto flex items-center justify-center px-2 py-4 sm:p-4 lg:p-6 ${
                      data?.status === "Delivered"
                        ? "text-[#15803D]"
                        : "text-[#B91C1C]"
                    }`}
                  >
                    <p className="bg-[#15803D1A] rounded-[50px] px-[11px] py-[3px] w-fit text-sm sm:text-base">
                      {data?.status}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <Pagination
            page={page}
            setPage={setPage}
            totalItems={totalItems}
            isLoading={isLoading}
          />
        </div>
      </div>
    </>
  );
}

export default OrderHistory;
