import CrewCardSkeleton from "@/components/CrewCardSkeleton";
import LocationFilterInput from "@/components/shared/LocationFilterInput";
import DynamicMap from "@/components/shared/map/DynamicMap";
import { useState } from "react";
import downArrow from "../../assets/downArrow.svg";
import CrewCard from "../../components/CrewCard";
import Pagination from "../../components/Pagination";
import { useGetYachtCrews } from "../../hook/yacht-crews.hook";
import { useGetCrewDepartmentList } from "@/hook/lists.hook";

// const DepartmentOptions = [
//   { value: "", label: "All" },
//   { value: "Deck", label: "Deck" },
//   { value: "Engineering", label: "Engineering" },
//   { value: "Interior", label: "Interior" },
//   { value: "Galley", label: "Galley" },
//   { value: "Security", label: "Security" },
//   { value: "Captain", label: "Captain" },
//   { value: "Spa", label: "Spa" },
//   { value: "Purser", label: "Purser" },
// ];

const DistanceOptions = [
  { value: "10", label: "10 km" },
  { value: "20", label: "20 km" },
  { value: "50", label: "50 km" },
  { value: "100", label: "100 km" },
];

function ExploreCrew() {
  const [page, setPage] = useState(1);
  const { data: crewDepartment } = useGetCrewDepartmentList();
  const [department, setDepartment] = useState(crewDepartment[0]?.label);
  const [distance, setDistance] = useState(DistanceOptions[0].value);

  console.log(crewDepartment);

  console.log(department);

  const {
    data: crews,
    totalItems,
    isLoading,
    locations,
    center,
    setCoordinates,
  } = useGetYachtCrews({
    page,
    department: department || crewDepartment[0]?.value,
    distance,
  });

  console.log(crews);

  return (
    <div>
      <div className="flex items-start 2xl:items-center justify-between flex-col 2xl:flex-row space-x-4 gap-4 2xl:gap-12 sm:space-x-6 w-full mt-4 mb-6">
        <h2 className="dashboard-page-title">Explore Crews</h2>
        <div
          className=" flex items-start 2xl:items-center 2xl:mx-0 mx-auto 2xl:w-max w-full gap-4 sm:gap-6 xl:gap-8 flex-col sm:flex-row flex-wrap md:flex-nowrap"
          style={{ marginLeft: "0" }}
        >
          <div className="w-full relative cursor-pointer bg-[#091820]">
            <select
              className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full appearance-none"
              id="business_category"
              onChange={(e) => setDepartment(e.target.value)}
            >
              {crewDepartment.map((item) => (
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
              <CrewCardSkeleton key={index} />
            ))
          ) : crews && crews.length > 0 ? (
            crews.map((crew) => <CrewCard key={crew.id} crew={crew} />)
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400">No crews found</p>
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

export default ExploreCrew;
