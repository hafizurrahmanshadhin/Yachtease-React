import calendericon from "@/assets/calender.svg";
import dateIcon from "@/assets/date-icon.svg";
import dollarIcon from "@/assets/dollar-icon.svg";
import locationIcon from "@/assets/location.svg";
import { formatDistanceToNow } from "date-fns";
import React from "react";

function JobCard({ job, isSelected, onClick }) {
  // console.log("job?.job_category", job?.job_category);
  return (
    <div
      onClick={onClick}
      className={`p-3 sm:p-5 text-light rounded flex flex-col gap-4 sm:gap-6  ${
        isSelected
          ? "border-[0.75px] border-[#FCFEE8] border-opacity-60"
          : "border-[0.75px] border-white border-opacity-10"
      }`}
    >
      <div className="flex justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          <img
            src={
              job?.user?.profile?.images[0]?.url ||
              job?.user?.avatar ||
              "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=60"
            }
            alt={job?.job_title || "Company Logo"}
            className="w-12 h-12 rounded object-cover"
          />
          <div>
            <p className="text-sm sm:text-base font-semibold leading-6">
              {job?.job_title}
            </p>
            <p className="text-xs sm:text-sm font-light leading-[14px] text-light text-opacity-70">
              {job?.job_category?.name}
            </p>
          </div>
        </div>
        <button className="bg-[#4A90E21A] bg-opacity-10 px-2 rounded h-max">
          <span className="text-[#4A90E2] text-sm sm:text-base leading-6 capitalize">
            {/* {job?.status === "active" ? "Open" : "Applied"} */}
            {job?.application_status}
          </span>
        </button>
      </div>
      <div className="flex flex-col gap-2 sm:gap-4">
        <div className="flex items-center gap-2">
          <img
            src={locationIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
          />
          <p className="text-xs sm:text-sm leading-5">{job?.location}</p>
        </div>
        {job?.rate_amount_from ||
          (job?.rate_amount_to && (
            <div className="flex items-center gap-2">
              <img
                src={dollarIcon}
                alt="icon"
                className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
              />
              <p className="text-xs sm:text-sm leading-5">
                {`$${Number(job?.rate_amount_from)?.toFixed(0)} - $${Number(
                  job?.rate_amount_to
                )?.toFixed(0)} USD`}
              </p>
            </div>
          ))}
        {job?.start_date ||
          (job?.end_date && (
            <div className="flex items-center gap-2">
              <img
                src={calendericon}
                alt="icon"
                className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
              />
              <p className="text-xs sm:text-sm leading-5">
                {new Date(job?.start_date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}{" "}
                -{" "}
                {new Date(job?.end_date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          ))}
        {job?.created_at && (
          <div className="flex items-center gap-2">
            <img
              src={dateIcon}
              alt="icon"
              className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
            />
            <p className="text-xs sm:text-sm leading-5 text-light text-opacity-70">
              Posted {formatDistanceToNow(new Date(job?.created_at))} ago
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default JobCard;
