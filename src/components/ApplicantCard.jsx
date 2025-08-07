import { useAuth } from "@/hook/auth.hook";
import { formatRelativeTime, navigateToMessages } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router";
import checkIcon from "../assets/check.svg";
import crossIcon from "../assets/cross2.svg";
import personIcon from "../assets/person.svg";
import { ROLES } from "./constant";
import {
  useDeclineYachtJobApplication,
  useMakeFavoriteApplication,
} from "@/hook/yacht-applicants.hook";
import { useState } from "react";

const ApplicantCard = ({ applicant }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { mutate: declineApplication, isPending: isDeclingApplication } =
    useDeclineYachtJobApplication();

  const { mutate: toggleApplicationFavorite } = useMakeFavoriteApplication();

  const [isFavorite, setIsFavorite] = useState(applicant?.is_favorite || false);

  const handleStartConversation = () => {
    const targetUser = {
      id: applicant?.user?.id,
      handle: applicant?.user?.handle,
      first_name: applicant?.user?.first_name,
      last_name: applicant?.user?.last_name,
      avatar: applicant?.user?.avatar,
    };

    navigateToMessages(navigate, user, targetUser, queryClient);
  };

  const handleDeclineApplication = (slug) => {
    declineApplication(slug);
  };

  const handleToggleFavoriteApplication = (id) => {
    setIsFavorite(!isFavorite);
    toggleApplicationFavorite(id);
  };

  console.log(applicant);

  return (
    <div className="p-4 sm:p-5 rounded border-white border-[0.75px] border-opacity-30">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src={applicant?.user?.avatar}
            alt={applicant?.user?.first_name}
            className="w-[60px] h-[60px] rounded-full"
          />
          <div className="space-y-1">
            <h3 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
              {applicant?.name}
            </h3>
            <div className="flex items-center gap-3">
              <p className="text-gray-400 text-sm capitalize">
                {ROLES[applicant?.user?.role_id]}
              </p>
              {/* Show which job they applied for */}
              <p className="text-gray-500 text-xs">
                Applied for: {applicant?.job_info?.title}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <button
            onClick={() => handleToggleFavoriteApplication(applicant?.slug)}
            // onClick={() => toggleApplicationFavorite(applicant)}
            className={`text-yellow-400 ${
              isFavorite ? "opacity-100" : "opacity-50"
            }`}
            title={isFavorite ? "Favorite Applicant" : "Add to Favorites"}
          >
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 sm:w-6 h-5 sm:h-6"
              >
                <path
                  d="M21 8.25C21 5.765 18.901 3.75 16.312 3.75C14.377 3.75 12.715 4.876 12 6.483C11.285 4.876 9.623 3.75 7.687 3.75C5.1 3.75 3 5.765 3 8.25C3 15.47 12 20.25 12 20.25C12 20.25 21 15.47 21 8.25Z"
                  stroke="#F9FD9E"
                  fill={isFavorite ? "#F9FD9E" : "none"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <p className="text-right text-xs sm:text-sm min-[800px]:text-base text-light opacity-80">
            Sent {formatRelativeTime(applicant.created_at)}
          </p>
        </div>
      </div>

      {/* Show application message if exists */}
      {applicant?.message && (
        <div className="mt-5 pb-5 border-b-[0.75px] border-white border-opacity-30">
          <h4 className="text-light text-base font-medium mb-2">
            Application Message
          </h4>
          <p className="text-xs sm:text-sm min-[800px]:text-base text-light opacity-70 leading-6">
            {applicant?.message}
          </p>
        </div>
      )}

      {/* Show bio if exists */}
      {applicant?.user?.profile?.bio && (
        <div className="mt-5 pb-5 border-b-[0.75px] border-white border-opacity-30">
          <h4 className="text-light text-base font-medium mb-2">Bio</h4>
          <p className="text-xs sm:text-sm min-[800px]:text-base text-light opacity-70 leading-6">
            {applicant?.user?.profile?.bio}
          </p>
        </div>
      )}

      {/* Job details */}
      {/* <div className="mt-5 pb-5 border-b-[0.75px] border-white border-opacity-30">
        <h4 className="text-light text-base font-medium mb-2">Job Details</h4>
        <div className="space-y-1">
          <p className="text-xs sm:text-sm min-[800px]:text-base text-light opacity-70">
            <span className="font-medium">Position:</span>{" "}
            {applicant?.job_info?.title}
          </p>
          <p className="text-xs sm:text-sm min-[800px]:text-base text-light opacity-70">
            <span className="font-medium">Location:</span>{" "}
            {applicant?.job_info?.location}
          </p>
          <p className="text-xs sm:text-sm min-[800px]:text-base text-light opacity-70">
            <span className="font-medium">Type:</span>{" "}
            {applicant?.job_info?.employment_type}
          </p>
          <p className="text-xs sm:text-sm min-[800px]:text-base text-light opacity-70">
            <span className="font-medium">Rate:</span> $
            {applicant?.job_info?.rate_amount_from} - $
            {applicant?.job_info?.rate_amount_to}
          </p>
        </div>
      </div> */}

      {/* <div className="mt-5 text-sm min-[800px]:text-base text-light leading-6">
        Application Status:{" "}
        <span
          className={`capitalize ${
            applicant?.status === "active" ? "text-green-400" : "text-gray-400"
          }`}
        >
          {applicant?.status}
        </span>
      </div> */}

      <div className="mt-7 flex gap-4 flex-col sm:flex-row justify-between flex-wrap">
        <div className="flex items-center gap-5">
          <button
            onClick={handleStartConversation}
            className="btn px-3 min-[800px]:px-6 py-2 min-[800px]:py-3 rounded border border-primary flex items-center justify-center gap-3 text-primary text-base font-medium"
          >
            <img src={checkIcon} alt="icon" />
            <p className="text-xs sm:text-sm min-[800px]:text-base font-medium">
              Start a conversation
            </p>
          </button>
          <button
            onClick={() => handleDeclineApplication(applicant?.slug)}
            className="btn px-3 min-[800px]:px-6 py-2 min-[800px]:py-3 rounded border border-light flex items-center justify-center gap-3 text-light text-base font-medium"
          >
            <img src={crossIcon} alt="icon" />
            <p className="text-xs sm:text-sm min-[800px]:text-base font-medium">
              {isDeclingApplication ? "Processing..." : "Decline application"}
            </p>
          </button>
        </div>
        <Link
          to={`/dashboard/yacht/manage-applicants/${applicant?.slug}`}
          className="btn px-3 min-[800px]:px-6 py-2 min-[800px]:py-3 rounded flex items-center justify-center gap-3 text-light text-base font-medium bg-[#0F2836]"
        >
          <img src={personIcon} alt="icon" />
          <p className="text-xs sm:text-sm min-[800px]:text-base font-medium">
            View Profile
          </p>
        </Link>
      </div>
    </div>
  );
};

export default ApplicantCard;
