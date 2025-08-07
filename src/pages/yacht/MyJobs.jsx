import { useEffect, useState } from "react";
import { Link } from "react-router";
import plusIcon from "../../assets/plus.svg";
import JobCard from "../../components/yacht-dashboard/JobCard";
import JobDetails from "../../components/yacht-dashboard/JobDetails";
import { useGetYachtMyPostedJobs } from "../../hook/yacht-my-job.hook";

const MyJobs = () => {
  const [status, setStatus] = useState("active");
  const { data: activeJobs } = useGetYachtMyPostedJobs("active");
  const { data: completedJobs } = useGetYachtMyPostedJobs("completed");
  const { data: canceledJobs } = useGetYachtMyPostedJobs("canceled");
  const [selectedJobSlug, setSelectedJobSlug] = useState(activeJobs[0]?.slug);

  const jobs = {
    active: activeJobs,
    completed: completedJobs,
    canceled: canceledJobs,
  };

  useEffect(() => {
    setSelectedJobSlug(jobs?.[status]?.[0]?.slug);
  }, [status, activeJobs, completedJobs, canceledJobs]);

  const tabs = [
    {
      key: "active",
      label: "Active Jobs",
      count: activeJobs.length,
    },
    {
      key: "completed",
      label: "Completed Jobs",
      count: completedJobs.length,
    },
    {
      key: "canceled",
      label: "Canceled Jobs",
      count: canceledJobs.length,
    },
  ];

  return (
    <div
      className="min-h-screen text-white bg-no-repeat bg-center bg-cover"
      //   style={{ backgroundImage: `url(${myJobBg})` }}
    >
      <h1 className="dashboard-page-title">My Job</h1>

      <div className="flex items-start sm:items-center justify-between flex-wrap gap-4 sm:gap-6 mb-4 sm:mb-8 mt-4 sm:mt-6">
        <div className="overflow-x-auto w-max scrollbar-custom">
          <div className="flex space-x-6 max-w-[70%] mb-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setStatus(tab.key)}
                className={`pb-4 text-base relative shrink-0 ${
                  status === tab.key ? "text-primary" : "text-gray-400"
                }`}
              >
                {tab.label}{" "}
                <span className="ml-2 text-sm bg-gray-800 px-2 py-0.5 rounded-full">
                  {tab.count}
                </span>
                {status === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] opacity-40" />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 flex justify-start md:justify-end">
          <Link
            to="/dashboard/yacht/my-job/create-job"
            className="btn w-max flex items-center  px-3 lg:px-5 py-2 lg:py-3.5 gap-2 lg:gap-3 bg-primary text-base text-[#of2836] font-medium rounded border border-white border-opacity-30 text-dark"
          >
            {" "}
            <img src={plusIcon} alt="icon" className="w-4 sm:w-6 h-4 sm:h-6" />
            Create Job Post
          </Link>
        </div>
      </div>

      <div className="flex items-stretch flex-col xl:flex-row gap-6">
        <div className="space-y-6 w-full xl:w-[60%]">
          <div className="space-y-4 overflow-y-auto w-full flex-1 max-h-[calc(100vh-200px)]">
            {jobs?.[status]?.length > 0 ? (
              jobs?.[status]?.map((job) => (
                <JobCard
                  key={job?.slug}
                  job={job}
                  isSelected={selectedJobSlug === job?.slug}
                  onClick={() => setSelectedJobSlug(job?.slug)}
                />
              ))
            ) : (
              <p className="text-center my-10">No Jobs Found</p>
            )}
          </div>
        </div>

        {selectedJobSlug && (
          <div className="relative flex-1 w-full">
            <JobDetails slug={selectedJobSlug} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MyJobs;
