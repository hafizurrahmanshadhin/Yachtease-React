import downArrow from "@/assets/downArrow.svg";
import searchIcon from "@/assets/search.svg";
import JobCard from "@/components/shared/JobCard";
import { useGetMyJobs } from "@/hook/my-job.hook";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router";
import JobDetails from "../../components/shared/JobDetails";
import { useGetJobCategoryList } from "@/hook/lists.hook";
import useDebounce from "@/hook/useDebounce";

// {jobTitle, jobType, jobOpen, jobLocation, minSalary, maxSalary, jobApplyStartDate, jobApplyEndDate, jobPostedTime}

function MyJob() {
  const { state } = useLocation();
  const [jobStatus, setJobStatus] = useState(state?.activeTab || "suggest");
  const [selectJobCategory, setSelectJobCategory] = useState(null);
  const [searchRaw, setSearchRaw] = useState("");
  const search = useDebounce(searchRaw, 500);
  const slug = state?.slug;

  const { data: suggestedJobs } = useGetMyJobs("suggest", {
    job_category: selectJobCategory,
    location: search,
  });
  const { data: appliedJobs } = useGetMyJobs("applied", {
    job_category: selectJobCategory,
    location: search,
  });
  const { data: jobCategory } = useGetJobCategoryList();

  const [selectedJobSlug, setSelectedJobSlug] = useState(
    suggestedJobs[0]?.slug
  );

  const jobs = useMemo(() => {
    return {
      suggest: suggestedJobs,
      applied: appliedJobs,
    };
  }, [suggestedJobs, appliedJobs]);

  useEffect(() => {
    setSelectedJobSlug(jobs?.[jobStatus]?.[0]?.slug);
  }, [jobStatus, jobs]);

  useEffect(() => {
    if (slug) {
      setSelectedJobSlug(slug);
    }
  }, [slug]);

  const tabs = [
    {
      label: "Suggested Job",
      status: "suggest",
      count: suggestedJobs?.length,
    },
    {
      label: "Applied Job",
      status: "applied",
      count: appliedJobs?.length,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="dashboard-page-title">Explore Jobs</h2>
      <>
        <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4 sm:gap-12 flex-wrap w-full mt-4 mb-6">
          <div className="flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setJobStatus(tab.status)}
                className={`pb-4 text-base relative shrink-0 ${
                  jobStatus === tab.status ? "text-primary" : "text-gray-400"
                }`}
              >
                {tab.label}
                {jobStatus === tab.status && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] opacity-40" />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 lg:gap-6 sm:flex-row flex-col w-full sm:w-max">
            {/* <div className="w-full relative cursor-pointer">
              <select
                className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820]
                                        placeholder:text-secondary placeholder:text-white/70 text-light text-sm
                                        leading-[21px] tracking-[-0.14px] w-full appearance-none"
                id="locations"
              >
                <option value="m1">Select location</option>
                <option value="m2">Select location 2</option>
                <option value="m3">Select location 3</option>
                <option value="m4">Select location 4</option>
              </select>
              <img
                src={downArrow}
                alt="Dropdown Arrow"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              />
            </div> */}
            <div className="w-full relative cursor-pointer">
              <select
                className="rounded-md border-[0.5px] border-white/40 opacity-60 px-6 py-3 bg-[#091820]
                                        placeholder:text-secondary placeholder:text-white/70 text-light text-sm
                                        leading-[21px] tracking-[-0.14px] w-full appearance-none "
                id="jobCategory"
                onChange={(e) => setSelectJobCategory(e.target.value)}
              >
                <option defaultChecked value={" "}>
                  All
                </option>
                {jobCategory?.map((item, index) => (
                  <option key={item?.id} value={item?.slug}>
                    {item?.label}
                  </option>
                ))}
              </select>
              <img
                src={downArrow}
                alt="Dropdown Arrow"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              />
            </div>
            <div className="w-full relative cursor-pointer">
              <label className="flex items-center gap-3 rounded-lg border border-white border-opacity-20 px-6 py-3 w-full sm:max-w-[412px] bg-[#091820]">
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full border-none outline-none bg-inherit text-sm font-Inter text-[#7D8592]"
                  onChange={(e) => {
                    setSearchRaw(e.target.value);
                  }}
                />
                <img src={searchIcon} alt="icon" />
              </label>
            </div>
          </div>
        </div>
      </>
      <div className="flex xl:flex-row flex-col-reverse w-full gap-8 mt-6 h-max">
        <div className="overflow-y-auto scrollbar-custom h-[calc(100vh-333px)] sm:h-[calc(100vh-10px)] w-full">
          <div className="space-y-6 w-full pr-1">
            {jobs?.[jobStatus]?.length > 0 ? (
              jobs?.[jobStatus]?.map((job) => (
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
        <div className="w-full h-full">
          {selectedJobSlug && (
            <div className="relative flex-1 w-full">
              <JobDetails slug={selectedJobSlug} jobStatus={jobStatus} />
            </div>
          )}
        </div>
      </div>
      {/* <div className="mt-8">
        <Pagination />
      </div> */}
    </div>
  );
}

export default MyJob;
