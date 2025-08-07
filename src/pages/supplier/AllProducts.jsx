import backIcon from '@/assets/back.svg';
import Pagination from '@/components/Pagination';
import ProductCard from '@/components/ProductCard';
import { useGetYachtSupplierProducts } from '@/hook/yacht-suppliers.hook';
import { useState } from 'react';
import { Link } from 'react-router';

function AllProducts() {
  const [activeTab, setActiveTab] = useState('active');
  const [page, setPage] = useState(1);

  const {
    data: products,
    totalItems,
    isLoading,
  } = useGetYachtSupplierProducts();

  const filteredProducts = products.filter(
    (product) => product.status === activeTab
  );

  console.log(filteredProducts);

  const tabs = [
    {
      label: 'All',
      status: 'all',
      count: products.filter((j) => j.status === 'all').length,
    },
    {
      label: 'Favorite',
      status: 'favorite',
      count: products.filter((j) => j.status === 'favorite').length,
    },
  ];

  console.log(filteredProducts);

  return (
    <section className="px-0 sm:px-4 lg:px-8">
      <div className="flex items-center gap-8">
        <Link
          to="/dashboard/yacht/manage-applicants"
          className="flex items-center gap-2 text-primary font-medium text-sm sm:text-base"
        >
          <img src={backIcon} alt="icon" />
          Back
        </Link>
        <p className="text-light">Supplies</p>
      </div>
      <div className="pt-6">
        <h1 className="text-[32px] text-light font-medium font-Inter mb-4">
          All Products
        </h1>
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-12">
              {tabs.map((tab) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.status)}
                  className={`pb-4 text-base max-[800px]:text-xl relative ${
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
          </div>
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4 xl:gap-6">
            {filteredProducts?.map((product, idx) => (
              <ProductCard product={product} key={idx} />
            ))}

            {isLoading && (
              <div className="flex items-center justify-center py-8">
                <p className="text-white">Loading...</p>
              </div>
            )}
          </div>

          <div className="text-left mt-4 mr-auto">
            <Pagination page={page} setPage={setPage} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AllProducts;
