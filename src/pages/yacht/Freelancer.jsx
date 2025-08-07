import FreelancerCardSkeleton from '@/components/FreelancerCardSkeleton';
import LocationFilterInput from '@/components/shared/LocationFilterInput';
import DynamicMap from '@/components/shared/map/DynamicMap';
import { useGetYachtFreelancers } from '@/hook/yacht-freelancers.hook';
import { useState } from 'react';
import downArrow from '../../assets/downArrow.svg';
import FreelancerCard from '../../components/FreelancerCard';
import Pagination from '../../components/Pagination';

const FreelanceCategoryOptions = [
  { value: '', label: 'All' },
  { value: 'Media & Content', label: 'Media & Content' },
  {
    value: 'Entertainment & Performance',
    label: 'Entertainment & Performance',
  },
  { value: 'Culinary & Hospitality', label: 'Culinary & Hospitality' },
  { value: 'Wellness & Care', label: 'Wellness & Care' },
  { value: 'Activities & Instruction', label: 'Activities & Instruction' },
  { value: 'Safety & Security', label: 'Safety & Security' },
  { value: 'Events & Planning', label: 'Events & Planning' },
  { value: 'Technical & Maintenance', label: 'Technical & Maintenance' },
  { value: 'Admin & Logistics', label: 'Admin & Logistics' },
  { value: 'Other', label: 'Other' },
];

const DistanceOptions = [
  { value: '10', label: '10 km' },
  { value: '20', label: '20 km' },
  { value: '50', label: '50 km' },
  { value: '100', label: '100 km' },
];

function Freelancers() {
  const [page, setPage] = useState(1);
  const [freelancerCategory, setFreelancerCategory] = useState(
    FreelanceCategoryOptions[0].value
  );
  const [distance, setDistance] = useState(DistanceOptions[0].value);

  const {
    data: freelancers,
    totalItems,
    isLoading,
    locations,
    center,
    setCoordinates,
  } = useGetYachtFreelancers({
    page,
    department: freelancerCategory,
    distance,
  });

  return (
    <div>
      <div className="flex items-start 2xl:items-center justify-between flex-col 2xl:flex-row space-x-4 gap-4 2xl:gap-12 sm:space-x-6 w-full mt-4 mb-6">
        <h2 className="dashboard-page-title">Explore Freelancers</h2>
        <div
          className="flex items-start 2xl:items-center 2xl:mx-0 mx-auto 2xl:w-max w-full gap-4 sm:gap-6 xl:gap-8 flex-col sm:flex-row flex-wrap md:flex-nowrap"
          style={{ marginLeft: '0' }}
        >
          <div className="w-full relative cursor-pointer bg-[#091820]">
            <select
              className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full appearance-none"
              id="business_category"
              onChange={(e) => setFreelancerCategory(e.target.value)}
            >
              {FreelanceCategoryOptions.map((item) => (
                <option value={item.value} key={item.value}>
                  {item.label}
                </option>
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
                <option value={item.value} key={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <img
              src={downArrow}
              alt="Dropdown Arrow"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
            />
          </div>
        </div>
      </div>
      <div className="grid xl:grid-cols-2 w-full gap-8 mt-6 relative">
        <div className="space-y-6 w-full">
          {isLoading ? (
            // Show multiple skeleton cards while loading
            Array.from({ length: 5 }, (_, index) => (
              <FreelancerCardSkeleton key={index} />
            ))
          ) : freelancers && freelancers.length > 0 ? (
            freelancers.map((freelancer) => (
              <FreelancerCard key={freelancer.id} freelancer={freelancer} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400">No freelancers found</p>
            </div>
          )}
        </div>
        <DynamicMap locations={locations} distance={distance} center={center} />
      </div>
      <div className="text-left mt-12 mr-auto">
        <Pagination
          page={page}
          setPage={setPage}
          totalItems={totalItems}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default Freelancers;
