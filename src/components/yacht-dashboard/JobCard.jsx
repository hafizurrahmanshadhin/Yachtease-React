import { useAuth } from "@/hook/auth.hook";
import { useGetSingleJobCategory } from "@/hook/lists.hook";
import { format, formatDistanceToNow } from "date-fns";
import { BiMapPin } from "react-icons/bi";
import { BsClock } from "react-icons/bs";
import { CgLock } from "react-icons/cg";
import { FaDollarSign } from "react-icons/fa";
import placeholderImage from "../../assets/placeholder.jpg";

const JobCard = ({ job, isSelected, onClick }) => {
  const { data: category } = useGetSingleJobCategory(job?.job_category_id);

  const { user } = useAuth();

  return (
    <div
      onClick={onClick}
      className={`p-5 rounded cursor-pointer transition-all w-full ${
        isSelected
          ? "border-[0.75px] border-[#FCFEE8] border-opacity-60"
          : "border-[0.75px] border-white border-opacity-10"
      }`}
    >
      <div className="flex gap-3 pb-4 border-b-[0.75px] border-[#FCFEE8] border-opacity-10">
        <img
          src={
            user?.profile?.images?.[user?.profile?.images?.length - 1]?.url ||
            placeholderImage
          }
          alt={job?.job_title || "Company Logo"}
          className="w-12 h-12 rounded object-cover"
        />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-light text-base font-medium mb-2">
                {job?.job_title}
              </h3>
              <p className="opacity-70 text-sm font-light">{category?.name}</p>
            </div>
            <span
              className={`px-1.5 rounded border-[0.5px] capitalize ${
                job?.status === "active"
                  ? "text-[#00CB56] bg-[#00CB56] bg-opacity-10 border-[0.50px] border-opacity-10 border-light"
                  : job?.status === "completed"
                  ? "text-[#4A90E2] bg-[#4A90E2] bg-opacity-10 border-[0.50px] border-opacity-10 border-light"
                  : "text-[#CCC] bg-light bg-opacity-10 border-[0.50px] border-opacity-10 border-light"
              }`}
            >
              {job?.status}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4 text-sm text-light font-light opacity-80">
        <div className="flex items-center gap-2">
          <BiMapPin />
          {job?.location}
        </div>
        {job?.rate_amount_from && job?.rate_amount_to && (
          <div className="flex items-center gap-2">
            <FaDollarSign />
            {`$${Number(job?.rate_amount_from)?.toFixed(0)} - $${Number(
              job?.rate_amount_to
            )?.toFixed(0)} USD`}
          </div>
        )}

        {job?.start_date && job?.end_date && (
          <div className="flex items-center gap-2">
            <CgLock size={16} />
            {`${format(new Date(job?.start_date), "dd MMM")} - ${format(
              new Date(job?.end_date),
              "dd MMM"
            )}`}
          </div>
        )}
        {job?.timestamp && (
          <div className="flex items-center gap-2">
            <BsClock />
            Posted {formatDistanceToNow(new Date(job?.timestamp))} ago
          </div>
        )}
      </div>
    </div>
  );
};

export default JobCard;
