import { useState } from "react";
import { Link } from "react-router";
import activeIcon from "../assets/active-icon.svg";
import expiredIcon from "../assets/expired-icon.svg";
import searchIcon from "../assets/search.svg";
import { useGetMyAllSubscriptions } from "@/hook/payment.hook";
import { formatDateTime } from "@/lib/utils";

function SubscriptionPaymentHistory() {
  const [search, setSearch] = useState("");

  // Determine the base path
  const isSupplierDashboard = location.pathname.startsWith("/dashboard");
  const basePath = isSupplierDashboard
    ? "/dashboard"
    : location.pathname.startsWith("/dashboard/supplier")
    ? "/dashboard/supplier"
    : location.pathname.startsWith("/dashboard/crew") && "/dashboard/crew";

  const { data: subscriptionPaymentData } = useGetMyAllSubscriptions({
    search,
  });

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return (
    <>
      <div className="overflow-auto w-full bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(7,18,24,0.2)] border-[0.75px] border-white border-opacity-10 flex flex-col rounded">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between space-y-2 p-4 lg:p-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
            Subscription Payment History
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
          <table className="min-w-full">
            <thead className=" border-t-[0.75px] border-b-[0.75px] border-[#FCFEE833]">
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                ID
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                DATE
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                PLAN NAME
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                PAYMENT METHOD
              </td>
              <td className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                STATUS
              </td>
            </thead>
            <tbody className="">
              {subscriptionPaymentData?.map((data, idx) => (
                <tr key={idx}>
                  <td className="text-sm lg:text-base font-normal leading-6 underline decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6">
                    <Link
                      to={`${basePath}/my-profile/payment-history/subscription-payment-details/${data.id}`}
                    >
                      #{data.id}
                    </Link>
                  </td>
                  <td className="text-sm lg:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                    {formatDateTime(data.started_at)}
                  </td>
                  <td className="text-sm lg:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                    {data?.plan_feature?.feature?.plan_name}
                  </td>
                  <td className="text-sm lg:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6">
                    {data.paymentMethod || "Credit Card"}
                  </td>
                  <td className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-4 lg:pt-6 px-2 sm:pl-4 lg:pl-6">
                    <img
                      src={data.status === "active" ? activeIcon : expiredIcon}
                      alt="icon"
                    />
                    <p className="text-sm lg:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto capitalize">
                      {data.status}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default SubscriptionPaymentHistory;
