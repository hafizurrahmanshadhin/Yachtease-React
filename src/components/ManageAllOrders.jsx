import React, { useEffect, useRef, useState } from 'react';
import searchIcon from '../assets/search.svg';
import downArrow from '../assets/downArrow.svg';
import actionIcon from '../assets/action-icon.svg';
import { Link } from 'react-router';
import deleteIcon from '../assets/delete-icon.svg';
import PostSuccessfulModal from './PostSuccessfulModal';
import TableSkeletonRow from './TableSkeletonRow';
import { useMutation } from '@tanstack/react-query';
import { useAxios } from '@/hook/axios.hook';
import toast from 'react-hot-toast';
import { formatDateTime } from '@/lib/utils';

function ManageAllOrders({ status, setStatus, setSearchTerm, orders = [], isLoading, isError, refetchOrder }) {
  const [deleteOrder, setDeleteOrder] = useState(false);
  const [openAction, setOpenAction] = useState(null);
  const actionRefs = useRef({});
  const { axiosPrivate } = useAxios();
  // delete order 
  const deleteMutation = useMutation({
    mutationKey: ['delete-order', openAction],
    mutationFn: async () => {
      const res = await axiosPrivate.delete(`/supplier/delete-order/${openAction}`);
      return res.data;
    },
    onSuccess: (response) => {
      console.log(response);
      toast.success(response?.message || 'Order deleted successfully');
      refetchOrder();
      setDeleteOrder(false);
    },
    onError: (error) => {
      console.log(error);
      toast.error(error?.response?.data?.message || 'Order deletion failed');
      setDeleteOrder(false);
    },
  })
  // Open/Close specific row action menu
  const handleOpenAction = (orderId) => {
    setOpenAction(openAction === orderId ? null : orderId);
  };

  const handleDeleteOrder = () => {
    setDeleteOrder(true);
  };
  const handleCloseDelete = () => {
    setDeleteOrder(false);
  };
  // Handle Click Outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openAction &&
        actionRefs.current[openAction] &&
        !actionRefs.current[openAction].contains(event.target)
      ) {
        setOpenAction(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openAction]);

  // main render
  return (
    <>
      <div className="border-[0.75px] border-light border-opacity-10 mt-4 sm:mt-8">
        {/* manage product table tab header section start */}
        <div className="flex items-start sm:items-center justify-end flex-col sm:flex-row gap-4 sm:gap-12 flex-wrap w-full p-4 sm:p-6 lg:p-8">
          {
            /**
             * 
             * <div className="hidden items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.status)}
                className={`pb-4 text-base relative shrink-0 ${activeTab === tab.status ? 'text-primary' : 'text-gray-400'
                  }`}
              >
                {tab.label}
                {activeTab === tab.status && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] opacity-40" />
                )}
              </button>
            ))}
          </div>
             * 
             * 
             */
          }
          <div className="basis-[50%] flex items-center gap-4 lg:gap-6 sm:flex-row flex-col w-full sm:w-max">
            <div className="w-full relative cursor-pointer">
              <select
                className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820]
            placeholder:text-secondary placeholder:text-white/70 text-light text-sm
            leading-[21px] tracking-[-0.14px] w-full appearance-none outline-none "
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="delivered">Delivered</option>
                <option value="canceled">Canceled</option>
              </select>
              <img
                src={downArrow}
                alt="Dropdown Arrow"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              />
            </div>
            <div className="w-full relative cursor-pointer">
              <label className="flex items-center gap-3 rounded-lg border border-white border-opacity-20 px-6 py-3 w-full sm:max-w-[412px] bg-[#091820]">
                <img src={searchIcon} alt="icon" />
                <input
                  type="text"
                  placeholder="Search Order"
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border-none outline-none bg-inherit text-sm font-Inter text-[#7D8592] "
                />
              </label>
            </div>
          </div>
        </div>
        {/* manage product table tab header section end */}
        {/* manage product table section start */}
        <div className="flex justify-between flex-col xl:flex-row gap-8 text-light">
          <div className="w-full overflow-y-auto scrollbar-custom">
            <table className="min-w-full">
              <thead className=" border-t-[0.75px] border-b-[0.75px] border-[#FCFEE833]">
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                  Order Id
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                  Date
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                  Customers
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                  Items
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 uppercase">
                  Amount
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-center uppercase">
                  Status
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-right uppercase">
                  ACTION
                </td>
              </thead>
              <tbody>
                {
                  isLoading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <TableSkeletonRow key={index} />
                    ))
                  ) : isError ? (
                    <tr>
                      <td colSpan="7" className="text-center text-red-500 text-xl py-20">
                        Something went wrong
                      </td>
                    </tr>
                  ) : orders?.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-10 text-xl">
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    orders?.map((data, idx) => (
                      <tr key={data?.id}>
                        <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                          <Link to={`/dashboard/supplier/manage-orders/${data.id}`}>
                            #{data.id}
                          </Link>
                        </td>
                        <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                          {formatDateTime(data.created_at)}
                        </td>
                        <td className="flex items-center gap-3 px-2 py-4 sm:p-4 lg:p-6">
                          <div className="px-[10px] py-[12px] size-16 shrink-0 rounded-[4px] bg-[rgba(15,40,54,0.40)]">
                            <img
                              src={data?.user?.avatar}
                              alt="order image"
                              className="w-full h-full"
                            />
                          </div>
                          <p className="text-sm  line-clamp-1 font-normal capitalize leading-6 decoration-solid decoration-auto">
                            {data?.user?.first_name + " " + data?.user?.last_name || ""}
                          </p>
                        </td>
                        <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                          {data.items?.length || 0}
                        </td>
                        <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap">
                          $ {data.total}
                        </td>
                        <td
                          className={`text-sm font-normal leading-5 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 ${data.status === 'delivered'
                            ? 'text-[#15803D]'
                            : data.status === 'pending'
                              ? 'text-[#FFC107]'
                              : 'text-[#B91C1C]'
                            }`}
                        >
                          <p
                            className={`${data.status === 'delivered'
                              ? 'bg-[#15803D1A]'
                              : data.status === 'pending'
                                ? 'bg-[#FFC1071A]'
                                : 'bg-[#B91C1C1A]'
                              } rounded-[50px] px-[11px] py-[3px] w-fit text-sm sm:text-base mx-auto`}
                          >
                            {data.status}
                          </p>
                        </td>
                        <td className="relative px-6 py-4 text-right">
                          <img
                            src={actionIcon}
                            alt="icon"
                            className="ml-auto cursor-pointer"
                            onClick={() => handleOpenAction(data.id)}
                          />
                          {openAction === data.id && (
                            <div
                              ref={(el) => (actionRefs.current[data.id] = el)}
                              className="absolute top-8 right-10 p-4 bg-[#091820] text-light border border-light border-opacity-10 rounded shadow-lg w-max"
                            >
                              <div
                                className="cursor-pointer flex items-center gap-2 py-2"
                                onClick={handleDeleteOrder}
                              >
                                <img src={deleteIcon} alt="icon" />
                                <p className="shrink-0">Delete Order</p>
                              </div>
                              {deleteOrder && (
                                <div className="fixed inset-0 flex items-center justify-center bg-[#050E13] bg-opacity-50 z-60 transform transition-all ease-out duration-300 text-light z-[15]">
                                  <PostSuccessfulModal>
                                    <div className='flex flex-col items-center gap-4'>
                                      <p className='text-2xl font-medium leading-[30px]'>Delete Order</p>
                                      <img src={deleteIcon} alt="icon" />
                                      <div className='flex flex-wrap items-center justify-end gap-6'>
                                        <button type="button" onClick={handleCloseDelete} className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#071218] ">
                                          <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#B5BCC1]">Cancel</p>
                                        </button>
                                        <button type="submit" onClick={() => deleteMutation.mutate()} className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#CD0000]">
                                          <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#FFF]">{deleteMutation.isPending ? "Deleting..." : "Yes, Delete"}</p>
                                        </button>
                                      </div>
                                    </div>
                                  </PostSuccessfulModal>
                                </div>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default ManageAllOrders;
