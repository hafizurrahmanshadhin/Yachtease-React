import { useAuth } from "@/hook/auth.hook";
import { useGetSingleJobCategory } from "@/hook/lists.hook";
import {
  useChangeYachtJobStatus,
  useDeleteYachtJob,
  useGetYachtSingleJob,
} from "@/hook/yacht-my-job.hook";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { BiEdit } from "react-icons/bi";
import { Link, useLocation } from "react-router";
import placeholderImage from "../../assets/placeholder.jpg";

const JobDetails = ({ slug }) => {
  const { data: job } = useGetYachtSingleJob(slug);
  const { mutate: changeStatus, isPending } = useChangeYachtJobStatus(slug);
  const location = useLocation();
  const [navigateButton, setNavigateButton] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const { mutate: deleteJob, isPending: isDeletingJob } = useDeleteYachtJob();

  const { user } = useAuth();

  const { data: category } = useGetSingleJobCategory(job?.job_category_id);

  const handleCloseJobForm = () => {
    setOpenModal(false);
  };

  const handleDeleteJob = (slug) => {
    deleteJob(slug);
  };

  console.log(job);

  useEffect(() => {
    if (location.pathname === "/dashboard/yacht/my-job") {
      setNavigateButton(true);
    } else {
      setNavigateButton(false);
    }
  }, [location.pathname]);

  return (
    <div className="rounded border-[0.75px] border-white border-opacity-10 sticky">
      <div className="flex flex-col items-center text-center gap-3 py-6 px-5 border-b-[0.75px] border-white border-opacity-30">
        <img
          src={
            user?.profile?.images?.[user?.profile?.images?.length - 1]?.url ||
            placeholderImage
          }
          alt={job?.company_name || "Company Logo"}
          className="w-20 h-20 rounded object-cover"
        />
        <div>
          <h2 className="text-white text-base font-medium mb-1">
            {job?.job_title}
          </h2>
          <p className="text-sm opacity-70 text-light font-light">
            {category?.name}
          </p>
        </div>
      </div>

      <div className="p-5 border-b-[0.75px] border-white border-opacity-30">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base text-light font-medium">Job Details</h2>

          <Link
            to={`/dashboard/yacht/my-job/edit-job/${job?.slug}`}
            className="text-light border border-[#0f2836] px-2 py-1 rounded flex items-center gap-2 text-xs btn"
          >
            <BiEdit />
            Edit
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">Job Type</h3>
            <p className="text-white text-sm capitalize">
              {job?.employment_type}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-light opacity-70 text-xs">Job Category</h3>
            <p className="text-white text-sm">{category?.name}</p>
          </div>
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
            <p className="text-white text-sm">{job?.number_of_openings}</p>
          </div>
          {job?.application_deadline && (
            <div className="space-y-1">
              <h3 className="text-light opacity-70 text-xs">Apply Deadline</h3>
              <p className="text-white text-sm flex items-center">
                <span>{format(job?.application_deadline, "dd MMM, yyyy")}</span>
              </p>
            </div>
          )}
          {job?.start_date && job?.end_date && (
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

      <div className="p-5 border-b-[0.75px] border-white border-opacity-30">
        <div dangerouslySetInnerHTML={{ __html: job?.job_description }} />
      </div>

      {job.status === "canceled" ? (
        <div className="p-5">
          <button
            onClick={() => {
              handleDeleteJob(job?.slug);
            }}
            className="w-full py-4 border border-[#B5BCC1] rounded text-[#B5BCC1]"
          >
            {isDeletingJob ? "Removing..." : "Remove From Cancel List"}
          </button>
        </div>
      ) : job.status === "completed" ? (
        <div className="p-5">
          <button
            onClick={() => {
              handleDeleteJob(job?.slug);
            }}
            className="w-full py-4 border border-[#B5BCC1] rounded text-[#B5BCC1]"
          >
            {isDeletingJob ? "Removing..." : "Remove From Complete List"}
          </button>
        </div>
      ) : (
        <div className="p-5 pb-6 flex gap-4">
          <button
            onClick={() => changeStatus("canceled")}
            disabled={isPending}
            className={`btn text-base text-light font-medium px-6 py-3 rounded flex-1 border  ${
              isPending && "opacity-60"
            }`}
          >
            Cancel Job
          </button>
          <button
            onClick={() => changeStatus("completed")}
            disabled={isPending}
            className={`btn text-base text-light font-medium px-6 py-3 rounded flex-1 border ${
              isPending && "opacity-60"
            }`}
          >
            Mark Job as Filled
          </button>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
