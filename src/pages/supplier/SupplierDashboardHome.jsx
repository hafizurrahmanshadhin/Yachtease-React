import cartIcon from '@/assets/cart.svg';
import applicationIcon from '@/assets/job-application.svg';
import bgImg from '@/assets/job-bg.png';
import productIcon from '@/assets/products.svg';
import revenueIcon from '@/assets/revenue.svg';
import Calendar from '@/components/Calendar';
import { ROLES } from '@/components/constant';
import MessageSkeleton from '@/components/MessageSkeleton';
import { useAuth } from '@/hook/auth.hook';
import { useGetChatList } from '@/hook/message.hook';
import {
  useGetSupplierRecentOrders,
  useGetSupplierTotalCount,
} from '@/hook/supplier-dashboard.hook';
import { Link, useNavigate, useSearchParams } from 'react-router';

// Card skeleton component for loading state
function CountCardSkeleton() {
  return (
    <div className="animate-pulse p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-white/10 bg-[#1a2230]">
      <div className="p-3 rounded bg-gray-700 w-12 h-12" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-6 bg-gray-700 rounded w-1/2" />
        <div className="h-4 bg-gray-700 rounded w-1/3" />
      </div>
    </div>
  );
}

// Order row skeleton component
function OrderRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="px-2 py-4 sm:p-4 lg:p-6">
        <div className="h-4 bg-gray-700 rounded w-20" />
      </td>
      <td className="px-2 py-4 sm:p-4 lg:p-6">
        <div className="h-4 bg-gray-700 rounded w-24" />
      </td>
      <td className="px-2 py-4 sm:p-4 lg:p-6">
        <div className="h-4 bg-gray-700 rounded w-16" />
      </td>
      <td className="px-2 py-4 sm:p-4 lg:p-6">
        <div className="h-6 bg-gray-700 rounded w-20 mx-auto" />
      </td>
    </tr>
  );
}

function SupplierDashboardHome() {
  const { data: chatList, isLoading: isLoadingChatList } = useGetChatList();
  const { data: totalCount, isLoading: isLoadingTotalCount } =
    useGetSupplierTotalCount();
  const { data: recentOrders, isLoading: isLoadingRecentOrders } =
    useGetSupplierRecentOrders();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const activeChatHandle = searchParams.get('user');
  const navigate = useNavigate();

  const preventParentScroll = (event) => {
    event.stopPropagation();
  };

  // Format date helper function
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch (error) {
      return 'N/A';
    }
  };

  // Get status color helper function
  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase();
    switch (statusLower) {
      case 'pending':
        return 'bg-[#FFC1071A] text-[#FFC107]';
      case 'completed':
      case 'delivered':
        return 'bg-[#27A64E1A] text-[#27A64E]';
      case 'cancelled':
        return 'bg-[#EF44441A] text-[#EF4444]';
      case 'processing':
        return 'bg-[#3B82F61A] text-[#3B82F6]';
      default:
        return 'bg-[#FFC1071A] text-[#FFC107]';
    }
  };

  return (
    <section>
      <h1 className="dashboard-page-title">Welcome!</h1>
      <div className="flex items-start sm:items-end justify-between flex-col sm:flex-row sm:gap-0">
        <div className="mt-3">
          <h3 className="text-light text-xl font-medium capitalize">
            {user?.first_name} {user?.last_name}
          </h3>
          <p className="text-xs text-light mt-1">{user?.location}</p>
        </div>
      </div>
      {/* homepage card section start */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 text-light mt-6 gap-2 sm:gap-5 lg:gap-7 2xl:gap-9">
        {isLoadingTotalCount ? (
          <>
            <CountCardSkeleton />
            <CountCardSkeleton />
            <CountCardSkeleton />
            <CountCardSkeleton />
          </>
        ) : (
          <>
            <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#3B82F6] bg-[#3B82F61A] bg-opacity-10">
              <div className="p-3 bg-[#3B82F6] rounded">
                <img src={cartIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  {totalCount?.total_order || 0}
                </p>
                <p className="text-xs sm:text-sm leading-5">Total Order</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#27A64E] bg-[#27A64E1A] bg-opacity-10">
              <div className="p-3 bg-[#27A64E] rounded">
                <img src={productIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  {totalCount?.total_product || 0}
                </p>
                <p className="text-xs sm:text-sm leading-5">Active Products</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#A855F7] bg-[#A855F71A] bg-opacity-10">
              <div className="p-3 bg-[#A855F7] rounded">
                <img src={applicationIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  {totalCount?.total_application || 0}
                </p>
                <p className="text-xs sm:text-sm leading-5">Job Application</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#F7C00F] bg-[#F7C00F1A] bg-opacity-10">
              <div className="p-3 bg-[#F7C00F] rounded">
                <img src={revenueIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  ${totalCount?.total_revenue || 0}
                </p>
                <p className="text-xs sm:text-sm leading-5">Total Revenue</p>
              </div>
            </div>
          </>
        )}
      </div>
      {/* homepage card section end */}
      <div className="mt-6 flex items-stretch flex-col-reverse xl:flex-row justify-between gap-6">
        {/* homapage recent order section start */}
        <div className="w-full xl:w-[60%] space-y-6 text-light border-[0.75px] border-white border-opacity-10 rounded bg-[#071218]">
          <div className="flex itmes-center justify-between px-4 lg:px-6 pt-4 sm:pt-8">
            <p className="text-base sm:text-lg lg:text-2xl font-semibold leading-9">
              Recent Orders
            </p>
            <Link
              to={`/dashboard/supplier/manage-orders`}
              className="text-xs sm:text-sm leading-6 text-[#B5BCC1] uppercase"
            >
              view all
            </Link>
          </div>
          <div className="bg-[#FCFEE833] h-[1px]"></div>
          <div
            className="w-full bg-[#071218] overflow-y-auto scrollbar-custom h-[calc(100vh-333px)] sm:h-[calc(100vh-353px)]"
            style={{ margin: '0px' }}
          >
            {isLoadingRecentOrders ? (
              // Loading skeleton
              <table className="w-full">
                <thead className="border-b-[0.75px] border-[#FCFEE833] bg-[#071218] sticky top-0 z-10">
                  <tr>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left">
                      Order ID
                    </th>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left">
                      DATE
                    </th>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left whitespace-nowrap">
                      Amount
                    </th>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left flex items-center justify-center">
                      STATUS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <OrderRowSkeleton key={idx} />
                  ))}
                </tbody>
              </table>
            ) : recentOrders?.length > 0 ? (
              // Actual orders table
              <table className="w-full">
                <thead className="border-b-[0.75px] border-[#FCFEE833] bg-[#071218] sticky top-0 z-10">
                  <tr>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left">
                      Order ID
                    </th>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left">
                      DATE
                    </th>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left whitespace-nowrap">
                      Amount
                    </th>
                    <th className="text-white font-poppins text-sm sm:text-base md:text-lg xl:text-xl font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase text-left flex items-center justify-center">
                      STATUS
                    </th>
                  </tr>
                </thead>
                <tbody className="overflow-y-auto">
                  {recentOrders.slice(0, 10).map((order, idx) => (
                    <tr key={order.id || idx}>
                      <td className="text-sm sm:text-base font-normal leading-6 underline px-2 py-4 sm:p-4 lg:p-6">
                        <Link
                          to={`/dashboard/supplier/manage-orders/${order.id}`}
                        >
                          #{order.order_id || order.id || `ORDER-${idx + 1}`}
                        </Link>
                      </td>
                      <td className="text-sm sm:text-base font-normal leading-6 px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                        {formatDate(
                          order.created_at || order.order_date || order.date
                        )}
                      </td>
                      <td className="text-sm sm:text-base font-normal leading-6 px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                        $
                        {order.total_amount ||
                          order.amount ||
                          order.price ||
                          '0.00'}
                      </td>
                      <td className="text-sm font-normal leading-5 flex items-center justify-center py-[6px] px-2 sm:px-4 my-[18px] mr-2 sm:mr-4 lg:mr-6 rounded-[50px]">
                        <p
                          className={`w-fit text-sm sm:text-base px-3 py-1 rounded-full ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status || 'Pending'}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              // No orders state
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gray-600 mb-4 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <h4 className="text-light text-base font-medium mb-2">
                  No Orders Yet
                </h4>
                <p className="text-xs text-light opacity-60">
                  You haven't received any orders yet. Start promoting your
                  products!
                </p>
              </div>
            )}
          </div>
        </div>
        {/* recent order section end */}
        {/* calender section start */}
        <div className="flex-1 space-y-6">
          <Calendar />
          <div
            className="rounded bg-no-repeat bg-center bg-cover bg-[#071218] border-[0.75px] border-white border-opacity-10"
            style={{ backgroundImage: `url(${bgImg})` }}
          >
            <div className="p-4 pb-0 flex items-center justify-between mb-6">
              <h3 className="text-base sm:text-lg lg:text-2xl font-medium text-light">
                Messages
              </h3>
              <Link
                to={`/dashboard/${ROLES[user?.role_id]}/messages`}
                className="text-xs sm:text-sm text-light opacity-60"
              >
                View All
              </Link>
            </div>

            <div
              onWheel={preventParentScroll}
              className="px-4 pb-4 space-y-6 h-[calc(100vh-541px)] sm:h-[calc(100vh-561px)] overflow-y-auto scrollbar-custom"
            >
              {isLoadingChatList ? (
                // Loading skeleton
                Array.from({ length: 5 }).map((_, idx) => (
                  <MessageSkeleton key={idx} />
                ))
              ) : chatList?.length > 0 ? (
                // Actual chat list
                chatList?.map((chat) => {
                  return (
                    <div
                      key={chat.id}
                      onClick={() => {
                        navigate(
                          `/dashboard/${ROLES[user?.role_id]}/messages?user=${
                            chat?.sender?.handle
                          }`
                        );
                      }}
                      className={`flex items-center p-3 rounded cursor-pointer transition-colors ${
                        activeChatHandle === chat?.sender?.handle
                          ? 'bg-[#0f283680]'
                          : 'hover:bg-[#0f283680]'
                      }`}
                    >
                      <div className="flex-1 flex items-start justify-between gap-6">
                        <div className="flex items-start gap-3">
                          <img
                            src={chat?.sender?.avatar}
                            alt={`${chat?.sender?.first_name} ${chat?.sender?.last_name}`}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="space-y-1">
                            <p className="text-base font-medium text-light capitalize">
                              {`${chat?.sender?.first_name} ${chat?.sender?.last_name}`}
                            </p>
                            {chat.text && (
                              <p className="text-light text-sm font-light">
                                {chat?.sender_id == chat?.receiver_id
                                  ? 'You: '
                                  : ''}
                                {chat.text}
                              </p>
                            )}
                          </div>
                        </div>

                        {chat.text && (
                          <div className="flex flex-col gap-1 items-end flex-1">
                            <p className="text-light opacity-70 text-xs font-light shrink-0">
                              {''}
                            </p>
                            {/* Unread messages */}
                            {/* <p className="w-[18px] h-[18px] rounded-full bg-primary flex items-center justify-center text-[#050E13] text-[10px]">
                              1
                            </p> */}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                // No messages state
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-600 mb-4 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-light text-base font-medium mb-2">
                    No Messages
                  </h4>
                  <p className="text-xs text-light opacity-60">
                    You don't have any messages yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* calender section end */}
      </div>
    </section>
  );
}

export default SupplierDashboardHome;
