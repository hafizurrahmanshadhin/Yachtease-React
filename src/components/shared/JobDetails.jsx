import { useGetSingleJob } from "@/hook/my-job.hook";
import { format } from "date-fns";
import { BiEdit } from "react-icons/bi";
import { Link } from "react-router";
import ApplyJobModal from "./ApplyJobModal";

const JobDetails = ({ slug, jobStatus }) => {
  const { data: job, isLoading } = useGetSingleJob(slug, jobStatus);

  if (isLoading) {
    return (
      <div className="rounded border-[0.75px] border-white border-opacity-10 sticky">
        <div className="flex flex-col items-center text-center gap-3 py-6 px-5 border-b-[0.75px] border-white border-opacity-30">
          <div className="w-20 h-20 rounded bg-gray-600 animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 w-32 bg-gray-600 rounded animate-pulse"></div>
            <div className="h-3 w-24 bg-gray-600 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="p-5 border-b-[0.75px] border-white border-opacity-30">
          <div className="flex items-center justify-between mb-5">
            <div className="h-5 w-24 bg-gray-600 rounded animate-pulse"></div>
            <div className="h-6 w-12 bg-gray-600 rounded animate-pulse"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="space-y-1">
                <div className="h-3 w-16 bg-gray-600 rounded animate-pulse"></div>
                <div className="h-4 w-20 bg-gray-600 rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 border-b-[0.75px] border-white border-opacity-30">
          <div className="space-y-3">
            <div className="h-4 w-full bg-gray-600 rounded animate-pulse"></div>
            <div className="h-4 w-3/4 bg-gray-600 rounded animate-pulse"></div>
            <div className="h-4 w-5/6 bg-gray-600 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="p-5 pb-6">
          <div className="h-12 w-full bg-gray-600 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded border-[0.75px] border-white border-opacity-10 sticky">
      <div className="flex flex-col items-center text-center gap-3 py-6 px-5 border-b-[0.75px] border-white border-opacity-30">
        <img
          src={
            job?.user?.profile?.images[0]?.url ||
            job?.user?.avatar ||
            job?.company_logo ||
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=60"
          }
          alt={job?.company_name || "Company Logo"}
          className="w-20 h-20 rounded object-cover"
        />
        <div>
          <h2 className="text-white text-base font-medium mb-1">
            {job?.job_title}
          </h2>
          <p className="text-sm opacity-70 text-light font-light">
            {job?.job_category?.name}
          </p>
        </div>
      </div>

      <div className="p-5 border-b-[0.75px] border-white border-opacity-30">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base text-light font-medium">Job Details</h2>

          {/* <Link
            to={`/dashboard/yacht/my-job/edit-job/${job?.slug}`}
            className="text-light border border-[#0f2836] px-2 py-1 rounded flex items-center gap-2 text-xs btn"
          >
            <BiEdit />
            Edit
          </Link> */}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">Job Type</h3>
            <p className="text-white text-sm capitalize">
              {job?.employment_type}
            </p>
          </div>
          {job?.job_category?.name && (
            <div className="space-y-1">
              <h3 className="text-light opacity-70 text-xs">Job Category</h3>
              <p className="text-white text-sm">{job?.job_category?.name}</p>
            </div>
          )}
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">Location</h3>
            <p className="text-white text-sm">{job?.location}</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">Employment Type</h3>
            <p className="text-white text-sm capitalize">
              {job?.employment_type}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">Salary</h3>
            <p className="text-white text-sm">
              {`$${Number(job?.rate_amount_from)?.toFixed(0)} - $${Number(
                job?.rate_amount_to
              )?.toFixed(0)} USD`}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">
              Number of Openings
            </h3>
            <p className="text-white text-sm">
              {job?.number_of_openings}
            </p>
          </div>
          {job?.application_deadline && (
            <div className="space-y-1">
              <h3 className="text-light opacity-70 text-xs">Apply Deadline</h3>
              <p className="text-white text-sm flex items-center">
                <span>{format(job?.application_deadline, "dd MMM, yyyy")}</span>
              </p>
            </div>
          )}
          {job?.start_date || job?.end_date || (
            <div className="space-y-1">
              <h3 className="text-light opacity-70 text-xs">
                Job Start & End Date
              </h3>
              <p className="text-white text-sm flex items-center">
                <span>{format(new Date(job?.start_date), "dd MMM, yyyy")}</span>
                <span className="mx-2">-</span>
                <span>{format(new Date(job?.end_date), "dd MMM, yyyy")}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 border-b-[0.75px] border-white border-opacity-30 text-white">
        <div
          dangerouslySetInnerHTML={{
            __html: job?.job_description,
          }}
        />
      </div>

      <ApplyJobModal jobSlug={slug} job={job} status={job?.application_status} />
    </div>
  );
};

export default JobDetails;
