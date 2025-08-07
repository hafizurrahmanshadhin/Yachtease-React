import { useState } from "react";
import ApplicantCard from "../../components/ApplicantCard";
// import Pagination from "../../components/Pagination";
import { useGetYachtJobApplications } from "../../hook/yacht-applicants.hook";

const ManageApplicants = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [page, setPage] = useState(1);
  const {
    data: jobsWithApplications,
    // totalItems,
    // isLoading,
  } = useGetYachtJobApplications({ page });


  // Flatten all job applications into a single array of applicants
  const allApplicants =
    jobsWithApplications?.flatMap((job) =>
      job.job_applications?.map((application) => ({
        ...application,
        job_info: {
          id: job.id,
          title: job.job_title,
          location: job.location,
          employment_type: job.employment_type,
          rate_amount_from: job.rate_amount_from,
          rate_amount_to: job.rate_amount_to,
          slug: job.slug,
          job_application_id: job.slug,
        },
      }))
    ) || [];

  // Filter applicants based on active tab
  const filteredApplicants = allApplicants.filter((applicant) => {
    if (activeTab === "all") return true;
    if (activeTab === "favorite") return applicant.is_favorite === 1;
    return true;
  });

  const favoriteApplicants = allApplicants.filter(
    (applicant) => applicant.is_favorite === 1
  );

  const tabs = [
    {
      label: "All Applicants",
      status: "all",
      count: allApplicants.length,
    },
    {
      label: "Favorite Applicants",
      status: "favorite",
      count: favoriteApplicants.length,
    },
  ];

  return (
    <div className="relative">
      <h1 className="dashboard-page-title mb-2">Manage Applicant</h1>
      <p className="text-light text-sm sm:text-base min-[800px]:text-lg leading-6 font-light mb-6">
        Keep track of workers who've applied for jobs and workers you've shared
        with, to you can follow up.
      </p>
      <div className="overflow-x-auto w-max scrollbar-custom">
        <div className="flex space-x-4 sm:space-x-6 w-full sm:w-[60%]">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.status)}
              className={`pb-4 text-base relative shrink-0 ${
                activeTab === tab.status ? "text-primary " : "text-gray-400"
              }`}
            >
              {tab.label}{" "}
              {/* <span className="ml-2 text-sm bg-gray-800 px-2 py-0.5 rounded-full">
                {tab.count}
              </span> */}
              {activeTab === tab.status && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] opacity-40" />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4 mt-6 sm:mt-8">
        {filteredApplicants?.map((applicant) => (
          <ApplicantCard
            key={`${applicant.id}-${applicant.user_id}`}
            applicant={applicant}
          />
        ))}
      </div>
      {/* <div className="mt-8">
        <Pagination
          page={page}
          setPage={setPage}
          totalItems={totalItems}
          isLoading={isLoading}
        />
      </div> */}
    </div>
  );
};

export default ManageApplicants;
