import LocationFilterInput from '@/components/shared/LocationFilterInput';
import DynamicMap from '@/components/shared/map/DynamicMap';
import useDebounce from '@/hook/useDebounce';
import { useState } from 'react';
import downArrow from '../../assets/downArrow.svg';
import searchIcon from '../../assets/search.svg';
import Pagination from '../../components/Pagination';
import SupplierCard from '../../components/SupplierCard';
import SupplierCardSkeleton from '../../components/SupplierCardSkeleton';
import { useGetYachtSuppliers } from '../../hook/yacht-suppliers.hook';

const CategoryOptions = [
  { value: '', label: 'All' },
  { value: 'Agents & Brokers', label: 'Agents & Brokers' },
  { value: 'Service Providers', label: 'Service Providers' },
  { value: 'Product Suppliers', label: 'Product Suppliers' },
  { value: 'Crew & Staffing', label: 'Crew & Staffing' },
  { value: 'Maintenance & Logistics', label: 'Maintenance & Logistics' },
];

const DistanceOptions = [
  { value: '10', label: '10 km' },
  { value: '20', label: '20 km' },
  { value: '50', label: '50 km' },
  { value: '100', label: '100 km' },
];

const Suppliers = () => {
  const [type, setType] = useState('supplier');
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState(CategoryOptions[0].value);
  const [searchRaw, setSearchRaw] = useState('');
  const search = useDebounce(searchRaw, 500);
  const [distance, setDistance] = useState(DistanceOptions[0].value);

  const {
    data: suppliers,
    totalItems,
    isLoading,
    locations,
    center,
    setCoordinates,
  } = useGetYachtSuppliers({
    page,
    business_category: category,
    business_name: search,
    distance,
    type,
  });


  const tabs = [
    {
      label: 'All',
      key: 'supplier',
      count: suppliers?.length,
    },
    {
      label: 'Favorite',
      key: 'isFavorite-supplier',
      count: suppliers?.length,
    },
  ];

  return (
    <>
      <h2 className="dashboard-page-title ">Explore Suppliers</h2>

      <div>
        <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4 sm:gap-12 w-full mt-4 mb-6">
          <div className="flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setType(tab.key)}
                className={`pb-4 text-base relative ${
                  type === tab.key ? 'text-primary' : 'text-gray-400'
                }`}
              >
                {tab.label}
                {type === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] opacity-40" />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 lg:gap-6 sm:flex-row flex-col w-full sm:w-max">
            <div className="w-full relative cursor-pointer bg-[#091820]">
              <select
                className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full appearance-none"
                id="business_category"
                onChange={(e) => setCategory(e.target.value)}
              >
                {CategoryOptions.map((item, idx) => (
                  <option value={item.value}>{item.label}</option>
                ))}
              </select>
              <img
                src={downArrow}
                alt="Dropdown Arrow"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              />
            </div>
            <LocationFilterInput setCoordinates={setCoordinates} />
            <div className="w-full relative cursor-pointer bg-[#091820]">
              <select
                className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full appearance-none "
                id="locations"
                onChange={(e) => setDistance(e.target.value)}
              >
                {DistanceOptions.map((item) => (
                  <option value={item.value}>{item.label}</option>
                ))}
              </select>
              <img
                src={downArrow}
                alt="Dropdown Arrow"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              />
            </div>
            <div className="w-full relative cursor-pointer">
              {/* search by business_name */}
              <label className="flex items-center gap-3 rounded-md border border-white border-opacity-20 px-6 py-3 w-full sm:max-w-[412px] bg-[#091820]">
                <input
                  type="text"
                  placeholder="Supplier Name"
                  className="w-full border-none outline-none bg-inherit text-sm font-Inter text-[#7D8592]"
                  onChange={(e) => {
                    setPage(1);
                    setSearchRaw(e.target.value);
                  }}
                />
                <img
                  src={searchIcon}
                  alt="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
                />
              </label>
            </div>
          </div>
        </div>

        <p className="text-light text-base leading-6">
          {suppliers?.length || 0} Maintenance suppliers found
        </p>
      </div>

      <div className="grid xl:grid-cols-2 w-full gap-8 mt-6 relative">
        <div className="space-y-6 w-full">
          {isLoading ? (
            // Show multiple skeleton cards while loading
            Array.from({ length: 5 }, (_, index) => (
              <SupplierCardSkeleton key={index} />
            ))
          ) : suppliers && suppliers.length > 0 ? (
            suppliers.map((supplier) => (
              <SupplierCard key={supplier.id} supplier={supplier} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400">No suppliers found</p>
            </div>
          )}
        </div>

        <DynamicMap locations={locations} distance={distance} center={center} />
      </div>
      <div className="mt-8">
        <Pagination
          page={page}
          setPage={setPage}
          totalItems={totalItems}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default Suppliers;
