import Pagination from '@/components/Pagination';
import { useAxios } from '@/hook/axios.hook';
import useDebounce from '@/hook/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import cancelIcon from '../assets/cancel-order.svg';
import cartIcon from '../assets/cart.svg';
import deliveredIcon from '../assets/delivered-order.svg';
import pendingIcon from '../assets/pending-order.svg';
import ManageAllOrders from '../components/ManageAllOrders';

function ManageOrders() {
  const actionRef = useRef(null);
  const [openAction, setOpenAction] = useState({});
  const [searchTerm, setSearchTerm] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const { axiosPrivate } = useAxios();
  // meta data
  const [meta, setMeta] = useState({
    last_page: 1,
    total: 0,
    current_page: 1,
    per_page: 10,
  });
  // status
  const [status, setStatus] = useState(null);
  // Use the debounce hook
  const debouncedSearchQuery = useDebounce(searchTerm, 300);
  // page click
  const handlePageClick = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  // get all orders
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ['get-orders', currentPage, debouncedSearchQuery, status],
    queryFn: async () => {
      const res = await axiosPrivate.get('/supplier/all-supplier-order', {
        params: {
          page: currentPage,
          search: debouncedSearchQuery,
          status: status,
        },
      });
      // Update meta data from response
      if (res.data?.data?.orders) {
        setMeta({
          last_page: res.data.data.orders.last_page,
          total: res.data.data.orders.total,
          current_page: res.data.data.orders.current_page,
          per_page: res.data.data.orders.per_page,
        });
      }
      return res.data?.data || {};
    },
  });
  // Handle Click Outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (actionRef.current && !actionRef.current.contains(event.target)) {
        setOpenAction(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section>
      <div className="flex items-start sm:items-end justify-between flex-col sm:flex-row sm:gap-0 gap-4">
        <h1 className="dashboard-page-title">Manage Orders</h1>
      </div>
      {/* manage product card section start */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 text-light mt-6 gap-2 sm:gap-5 lg:gap-7 2xl:gap-9">
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#3B82F6] bg-[#3B82F61A] bg-opacity-10">
          <div className="p-3 bg-[#3B82F6] rounded">
            <img src={cartIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              {data?.total_orders || 0}
            </p>
            <p className="text-xs sm:text-sm leading-5">Total Order</p>
          </div>
        </div>
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#27A64E] bg-[#27A64E1A] bg-opacity-10">
          <div className="p-3 bg-[#27A64E] rounded">
            <img src={deliveredIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              {data?.delivered_orders || 0}
            </p>
            <p className="text-xs sm:text-sm leading-5">Delivered Order</p>
          </div>
        </div>
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#F7C00F] bg-[#F7C00F1A] bg-opacity-10">
          <div className="p-3 bg-[#F7C00F] rounded">
            <img src={pendingIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              {data?.pending_orders || 0}
            </p>
            <p className="text-xs sm:text-sm leading-5">Pending Order</p>
          </div>
        </div>
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#B91C1C] bg-[#B91C1C1A] bg-opacity-10">
          <div className="p-3 bg-[#B91C1C] rounded">
            <img src={cancelIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              {data?.canceled_orders || 0}
            </p>
            <p className="text-xs sm:text-sm leading-5">Cancel Order</p>
          </div>
        </div>
      </div>
      {/* manage order card section end */}
      <ManageAllOrders
        openAction={openAction}
        setOpenAction={setOpenAction}
        status={status}
        setStatus={setStatus}
        setSearchTerm={setSearchTerm}
        isLoading={isLoading}
        isError={isError}
        orders={data?.orders?.data || []}
        refetchOrder={refetch}
      />

      <div className="text-left mt-12 mr-auto">
        <Pagination
          page={currentPage}
          setPage={setCurrentPage}
          totalItems={meta?.total}
          perPage={meta?.per_page}
          isLoading={isLoading}
        />
      </div>
    </section>
  );
}
export default ManageOrders;

{
  /** 
  const [activeTab, setActiveTab] = useState("all");
    const tabs = [
    {
      label: "All",
      status: "all",
      count: orders.length,
    },
    {
      label: "Delivered",
      status: "delivered",
      count: orders.filter((j) => j.status === "delivered").length,
    },
    {
      label: "Pending",
      status: "pending",
      count: orders.filter((j) => j.status === "pending").length,
    },
    {
      label: "Cancel",
      status: "cancel",
      count: orders.filter((j) => j.status === "cancel").length,
    },
  ];
   const [deleteProduct, setDeleteProduct] = useState(false);

  
  const filteredOrders =
    activeTab === "all"
      ? orders
      : orders.filter((order) => order.status === activeTab);

  const handleDeleteProduct = () => {
    setDeleteProduct(true);
  };

  const handleCloseJobForm = () => {
    setOpenProductForm(false);
    setOpenEditProductForm(false);
    setDeleteProduct(false);
  };

  // for multiple action state
  const handleOpenAction = (id) => {
    setOpenAction((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };
 */
}
