import actionIcon from '@/assets/action-icon.svg';
import downArrow from '@/assets/downArrow.svg';
import productIcon from '@/assets/products.svg';
import revenueIcon from '@/assets/revenue.svg';
import searchIcon from '@/assets/search.svg';
import Pagination from '@/components/Pagination';
import AddProductModal from '@/components/supplier-dashboard/AddProductModal';
import DeleteProductModal from '@/components/supplier-dashboard/DeleteProductModal';
import EditProductModal from '@/components/supplier-dashboard/EditProductModal';
import { useGetProducts } from '@/hook/supplier-product.hook';
import { useEffect, useRef, useState } from 'react';

function ManageProducts() {
  const [page, setPage] = useState(1);
  // const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('active');
  const {
    data: products,
    totalItems,
    counts,
    isLoading,
  } = useGetProducts({ page, search, status });
  const [activeTab, setActiveTab] = useState('all');
  const [openAction, setOpenAction] = useState({});
  const actionRef = useRef(null);

  const tabs = [
    {
      label: 'All',
      status: 'all',
      count: products.length,
    },
    {
      label: 'Best Selling',
      status: 'best selling',
      count: products.filter((j) => j.status === 'bestSelling').length,
    },
    {
      label: 'Top Revenue',
      status: 'top revenue',
      count: products.filter((j) => j.status === 'topRevenue').length,
    },
  ];

  // for multiple action state
  const handleOpenAction = (id) => {
    setOpenAction((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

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
        <h1 className="dashboard-page-title">Manage Products</h1>
        <AddProductModal />
      </div>
      {/* manage product card section start */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 text-light mt-6 gap-2 sm:gap-5 lg:gap-7 2xl:gap-9">
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#3B82F6] bg-[#3B82F61A] bg-opacity-10">
          <div className="p-3 bg-[#3B82F6] rounded">
            <img src={productIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              {counts.product_count}
            </p>
            <p className="text-xs sm:text-sm leading-5">Total Product</p>
          </div>
        </div>
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#3B82F6] bg-[#3B82F61A] bg-opacity-10">
          <div className="p-3 bg-[#3B82F6] rounded">
            <img src={productIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              {counts.new_products}
            </p>
            <p className="text-xs sm:text-sm leading-5">New Product</p>
          </div>
        </div>
        <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#F7C00F] bg-[#F7C00F1A] bg-opacity-10">
          <div className="p-3 bg-[#F7C00F] rounded">
            <img src={revenueIcon} alt="icon" className="shrink--0" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
              ${counts.total_revenue}
            </p>
            <p className="text-xs sm:text-sm leading-5">Total Revenue</p>
          </div>
        </div>
      </div>
      {/* manage product card section end */}
      {/* manage product section table start */}
      <div className="border-[0.75px] border-light border-opacity-10 mt-4 sm:mt-8">
        {/* manage product table tab header section start */}
        <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4 sm:gap-12 flex-wrap w-full p-4 sm:p-6 lg:p-8">
          <div className="flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.status)}
                className={`pb-4 text-base relative shrink-0 ${
                  activeTab === tab.status ? 'text-primary' : 'text-gray-400'
                }`}
              >
                {tab.label}
                {activeTab === tab.status && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] opacity-40" />
                )}
              </button>
            ))}
          </div>
          <div className="basis-[40%] flex items-center gap-4 lg:gap-6 sm:flex-row flex-col w-full sm:w-max">
            <div className="w-full relative cursor-pointer">
              <label className="flex items-center gap-3 rounded-lg border border-white border-opacity-20 px-6 py-3 w-full sm:max-w-[412px] bg-[#091820]">
                <img src={searchIcon} alt="icon" />
                <input
                  type="text"
                  placeholder="Search products by name"
                  className="w-full border-none outline-none bg-inherit text-sm font-Inter text-[#7D8592]"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
            </div>
            <div className="w-full relative cursor-pointer">
              <select
                className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820]
            placeholder:text-secondary placeholder:text-white/70 text-light text-sm
            leading-[21px] tracking-[-0.14px] w-full appearance-none outline-none "
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="cancel">Cancel</option>
              </select>
              <img
                src={downArrow}
                alt="Dropdown Arrow"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              />
            </div>
          </div>
        </div>
        {/* manage product table tab header section end */}
        {/* manage product table section start */}
        <div className="flex justify-between flex-col xl:flex-row gap-8 text-light">
          <div className="w-full overflow-y-auto scrollbar-custom">
            <table className="min-w-full">
              <thead className=" border-t-[0.75px] border-b-[0.75px] border-[#FCFEE833]">
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                  PRODUCT NAME
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6">
                  PRICE
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-center">
                  STOCK
                </td>
                <td className="text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-right">
                  ACTION
                </td>
              </thead>
              <tbody>
                {products?.map((product) => (
                  <tr key={product.id}>
                    <td className="flex items-center gap-3 px-2 py-4 sm:p-4 lg:p-6">
                      <div className="px-[10px] py-[12px] w-16 h-16 rounded-[4px] bg-[rgba(15,40,54,0.40)]">
                        <img
                          src={product?.images?.[0]?.url}
                          alt="product image"
                          className="w-full h-full"
                        />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto">
                          {product.product_name}
                        </p>
                        <p className="text-xs sm:text-sm font-normal leading-5 decoration-solid decoration-auto">
                          #{String(product?.id)?.padStart(6, '0')}
                        </p>
                      </div>
                    </td>
                    <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0">
                      ${product.price}
                    </td>
                    <td className="text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-center">
                      {product.quantity}
                    </td>
                    <td className="relative text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right">
                      <img
                        src={actionIcon}
                        alt="icon"
                        className="ml-auto cursor-pointer"
                        onClick={() => handleOpenAction(product.id)}
                      />
                      {openAction[product.id] && (
                        <div
                          ref={actionRef}
                          className="absolute top-[30px] lg:top-[32px] right-[58px] lg:right-[68px mt-2 p-4 bg-[#091820] text-light border-[0.75px] border-light border-opacity-10 rounded flex flex-col gap-3 min-w-[140px] z-50 shadow-lg"
                        >
                          <EditProductModal product={product} />
                          <DeleteProductModal product={product} />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* manage product table section end */}
        {/* manage product section table end */}
      </div>
      <div className="mt-8">
        <Pagination
          page={page}
          setPage={setPage}
          totalItems={totalItems}
          isLoading={isLoading}
        />
      </div>
    </section>
  );
}

export default ManageProducts;
