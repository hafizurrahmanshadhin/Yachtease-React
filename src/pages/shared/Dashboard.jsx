import { ROLES } from "@/components/constant";
import { useApplicationOverview } from "@/hook/application-overview.hook";
import { useAuth } from "@/hook/auth.hook";
import { useGetMyJobs } from "@/hook/my-job.hook";
import { Link, useLocation, useNavigate } from "react-router";
import applicationIcon from "../../assets/job-application.svg";
import JobCard from "../../components/shared/JobCard";

// Simple skeleton loader for cards
function CardSkeleton() {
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

// Skeleton for job cards grid
function JobCardSkeletonGrid({ count = 3 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse p-3 sm:p-5 text-light rounded flex flex-col gap-4 sm:gap-6 border-[0.75px] border-white border-opacity-10"
        >
          {/* Header section with avatar, title, and status */}
          <div className="flex justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Avatar skeleton */}
              <div className="w-12 h-12 rounded bg-gray-700" />
              <div className="flex flex-col gap-2">
                {/* Job title skeleton */}
                <div className="h-4 sm:h-5 bg-gray-700 rounded w-32 sm:w-40" />
                {/* Job category skeleton */}
                <div className="h-3 sm:h-4 bg-gray-700 rounded w-24 sm:w-28" />
              </div>
            </div>
            {/* Status button skeleton */}
            <div className="h-6 sm:h-7 bg-gray-700 rounded w-16 sm:w-20" />
          </div>

          {/* Details section */}
          <div className="flex flex-col gap-2 sm:gap-4">
            {/* Location skeleton */}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 sm:w-6 sm:h-6 rounded bg-gray-700" />
              <div className="h-3 sm:h-4 bg-gray-700 rounded w-28 sm:w-32" />
            </div>

            {/* Salary skeleton */}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 sm:w-6 sm:h-6 rounded bg-gray-700" />
              <div className="h-3 sm:h-4 bg-gray-700 rounded w-36 sm:w-40" />
            </div>

            {/* Date range skeleton */}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 sm:w-6 sm:h-6 rounded bg-gray-700" />
              <div className="h-3 sm:h-4 bg-gray-700 rounded w-40 sm:w-44" />
            </div>

            {/* Posted date skeleton */}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 sm:w-6 sm:h-6 rounded bg-gray-700" />
              <div className="h-3 sm:h-4 bg-gray-700 rounded w-32 sm:w-36" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

function Dashboard() {
  const { user } = useAuth();
  const { data: applicationOverview, isLoading } = useApplicationOverview();
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const { data: suggestedJobs, isLoading: suggestedJobsLoading } =
    useGetMyJobs("suggest");
  const { data: appliedJobs, isLoading: appliedJobsLoading } =
    useGetMyJobs("applied");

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
      {/* overview */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 text-light mt-6 gap-2 sm:gap-5 lg:gap-7 2xl:gap-9">
        {isLoading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <div className="hidden xl:block" /> {/* for 4th col on xl */}
          </>
        ) : (
          <>
            <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#3B82F6] bg-[#3B82F61A] bg-opacity-10">
              <div className="p-3 bg-[#3B82F6] rounded">
                <img src={applicationIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  {applicationOverview?.totalApplication || 0}
                </p>
                <p className="text-xs sm:text-sm leading-5">
                  Total Application
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#27A64E] bg-[#27A64E1A] bg-opacity-10">
              <div className="p-3 bg-[#27A64E] rounded">
                <img src={applicationIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  {applicationOverview?.activeApplications ||
                    applicationOverview?.availableApplications ||
                    0}
                </p>
                <p className="text-xs sm:text-sm leading-5">
                  Available Application
                </p>
              </div>
            </div>
            {/* <div className="p-4 flex items-center gap-3 rounded-[8px] border-[0.75px] border-[#A855F7] bg-[#A855F71A] bg-opacity-10">
              <div className="p-3 bg-[#A855F7] rounded">
                <img src={applicationIcon} alt="icon" className="shrink--0" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-9">
                  {applicationOverview?.jobOffers || 0}
                </p>
                <p className="text-xs sm:text-sm leading-5">Job Offer</p>
              </div>
            </div> */}
            <div className="hidden xl:block" /> {/* for 4th col on xl */}
          </>
        )}
      </div>
      {/* Available Jobs */}
      <div className="mt-6 space-y-6 p-[30px_32px] rounded-[4px] border border-[rgba(252,254,232,0.20)] bg-[#071218] text-[#FFF]">
        <div className="flex justify-between items-center">
          <div className="text-[24px] font-medium leading-[36px]">
            Available Position
          </div>
          <Link
            to={`/dashboard/${ROLES[user?.role_id]}/my-job`}
            className="text-[#B5BCC1] text-[14px] font-normal leading-[20px]"
          >
            View All
          </Link>
        </div>
        <div className="grid lg:grid-cols-2 2xl:grid-cols-3 gap-5">
          {suggestedJobsLoading ? (
            <JobCardSkeletonGrid count={3} />
          ) : suggestedJobs?.length > 0 ? (
            suggestedJobs
              .filter((job) => job.status == "active")
              .slice(0, 3)
              .map((job) => (
                <JobCard
                  key={job?.slug}
                  job={job}
                  isSelected={false}
                  onClick={() =>
                    navigate(`${path}/my-job`, {
                      state: { slug: job?.slug },
                    })
                  }
                />
              ))
          ) : (
            <div className="col-span-full text-center text-light py-8">
              <div className="flex flex-col items-center gap-2">
                <span className="text-2xl">😕</span>
                <span className="text-base font-medium">
                  No available positions at the moment.
                </span>
                <span className="text-sm text-gray-400">
                  Please check back later for new opportunities.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Applied Jobs */}
      <div className="mt-6 space-y-6 p-[30px_32px] rounded-[4px] border border-[rgba(252,254,232,0.20)] bg-[#071218] text-[#FFF]">
        <div className="flex justify-between items-center">
          <div className="text-[24px] font-medium leading-[36px]">
            Your Application
          </div>
          <Link
            to={`/dashboard/${ROLES[user?.role_id]}/my-job`}
            state={{ activeTab: "applied" }}
            className="text-[#B5BCC1] text-[14px] font-normal leading-[20px]"
          >
            View All
          </Link>
        </div>
        <div className="grid lg:grid-cols-2 2xl:grid-cols-3 gap-5">
          {appliedJobsLoading ? (
            <JobCardSkeletonGrid count={3} />
          ) : appliedJobs?.length > 0 ? (
            appliedJobs?.slice(0, 3).map((job) => (
              <JobCard
                key={job?.slug}
                job={job}
                isSelected={false}
                onClick={() =>
                  navigate(`${path}/my-job`, {
                    state: { slug: job?.slug, activeTab: job?.application_status === "applied" ? "applied" : "suggest" },
                  })
                }
              />
            ))
          ) : (
            <div className="col-span-full text-center text-light py-8">
              <div className="flex flex-col items-center gap-2">
                <span className="text-2xl">📭</span>
                <span className="text-base font-medium">
                  You haven't applied to any jobs yet.
                </span>
                <span className="text-sm text-gray-400">
                  Start exploring and apply to your dream job!
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
