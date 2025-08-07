import { ROLES } from "@/components/constant";
import JobApplicationSkeleton from "@/components/JobApplicationSkeleton";
import MessageSkeleton from "@/components/MessageSkeleton";
import { useAuth } from "@/hook/auth.hook";
import { useGetChatList } from "@/hook/message.hook";
import { Link, useNavigate, useSearchParams } from "react-router";
import avatar from "../../assets/avatar.png";
import bgImg from "../../assets/job-bg.png";
import plusIcon from "../../assets/plus.svg";
import Calendar from "../../components/Calendar";
import {
  useGetYachtActiveJobs,
  useGetYachtJobApplications,
  useGetYachtPendingJobs,
} from "../../hook/yacht-dashboard.hook";
import { getTotalExperience } from "@/lib/utils";

const YachtDashboardHome = () => {
  const { data: activeJobs } = useGetYachtActiveJobs();
  const { data: pendingJobs } = useGetYachtPendingJobs();
  const { data: jobApplications, isLoading: isLoadingApplications } =
    useGetYachtJobApplications();
  const { data: chatList, isLoading: isLoadingChatList } = useGetChatList();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const activeChatHandle = searchParams.get("user");
  const navigate = useNavigate();

  const preventParentScroll = (event) => {
    event.stopPropagation();
  };

  console.log(jobApplications);

  return (
    <section>
      <h1 className="dashboard-page-title">Welcome!</h1>
      <div className="flex items-start sm:items-end justify-between flex-col sm:flex-row sm:gap-0 gap-4">
        <div className="mt-3">
          <h3 className="text-light text-xl font-medium capitalize">
            {user?.first_name} {user?.last_name}
          </h3>
          <p className="text-xs text-light mt-1">{user?.location}</p>
        </div>

        <Link
          to="/dashboard/yacht/my-job/create-job"
          className="btn w-max justify-center flex items-center px-3 lg:px-5 py-2 lg:py-3.5 gap-2 lg:gap-3 bg-primary text-base text-[#of2836] font-medium rounded border border-white border-opacity-30"
        >
          {" "}
          <img src={plusIcon} alt="icon" className="w-4 sm:w-6 h-4 sm:h-6" />
          <p className="text-xs sm:text-sm lg:text-base">Create Job Post</p>
        </Link>
      </div>

      <div className="mt-6 flex items-stretch flex-row max-[918px]:flex-col justify-between gap-6">
        <div className="max-[918px]:w-full w-[60%] space-y-6">
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Active Jobs */}
            <div className="rounded border-[0.75px] border-white border-opacity-10 bg-[#071218] p-2 sm:p-4 flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className={`w-3 sm:w-4 h-3 sm:h-4 rounded-full border shrink-0 border-[#00cb56] flex items-center justify-center`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full shrink-0 bg-[#00cb56]`}
                    ></div>
                  </div>
                  <h3 className="text-xs sm:text-sm lg:text-base text-light opacity-80">
                    Active Jobs
                  </h3>
                </div>
                <Link
                  to="/dashboard/yacht/my-job"
                  className="text-xs text-light opacity-60"
                >
                  View All
                </Link>
              </div>
              <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-medium text-light">
                {String(activeJobs).padStart(2, "0")}
              </h2>
            </div>

            {/* Pending Jobs */}
            <div className="rounded border-[0.75px] border-white border-opacity-10 bg-[#071218] p-2 sm:p-4 flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className={`w-3 sm:w-4 h-3 sm:h-4 rounded-full border shrink-0 border-[#F1C40F] flex items-center justify-center`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full shrink-0 bg-[#F1C40F]`}
                    ></div>
                  </div>
                  <h3 className="text-xs sm:text-sm lg:text-base text-light opacity-80">
                    Pending Jobs
                  </h3>
                </div>
                <Link
                  to="/dashboard/yacht/manage-applicants"
                  className="text-xs text-light opacity-60"
                >
                  View All
                </Link>
              </div>
              <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-medium text-light">
                {String(pendingJobs).padStart(2, "0")}
              </h2>
            </div>
          </div>

          <div
            className="rounded border-[0.75px] border-white border-opacity-10 bg-[#071218] bg-no-repeat bg-center bg-cover"
            style={{ backgroundImage: `url(${bgImg})` }}
          >
            <div className="flex items-center justify-between p-2 sm:p-4 border-b-[0.75px] border-white border-opacity-10">
              <h3 className="text-base sm:text-lg lg:text-2xl font-medium text-light">
                Job Applicants
              </h3>
              <Link
                to="/dashboard/yacht/manage-applicants"
                className="text-xs sm:text-sm text-light opacity-60 px-5 py-2.5"
              >
                View All
              </Link>
            </div>

            <div
              onWheel={preventParentScroll}
              className="flex p-2 sm:p-4 flex-col gap-6 h-[calc(100vh-457px)] sm:h-[calc(100vh-477px)] overflow-auto scrollbar-custom"
            >
              {isLoadingApplications ? (
                // Loading skeleton
                Array.from({ length: 5 }).map((_, idx) => (
                  <JobApplicationSkeleton key={idx} />
                ))
              ) : jobApplications?.length > 0 ? (
                // Actual applications
                jobApplications.map((applicant, idx) => {
                  console.log(applicant);
                  const experience = getTotalExperience(
                    applicant?.user?.experience
                  );

                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between w-full"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          className="w-12 h-12 rounded-full"
                          src={applicant?.user?.avatar || avatar}
                          alt="icon"
                        />
                        <div>
                          <h4 className="text-light text-sm sm:text-base font-medium mb-1">
                            {applicant?.name}
                          </h4>
                          <p className="text-xs sm:text-xs text-light opacity-60 flex items-center">
                            <span>Exp : {experience}</span>{" "}
                            <span className="mx-1 w-1 h-1 rounded-full bg-[#f9fd9e] block shrink-0"></span>{" "}
                            <span>{applicant?.user?.location}</span>
                          </p>
                        </div>
                      </div>
                      {applicant?.user?.role && (
                        <p
                          className={`px-1.5 rounded border-[0.5px] text-xs sm:text-sm lg:text-base capitalize
                      ${
                        applicant?.user?.role?.name === "freelancer"
                          ? "bg-[#4A90E2] bg-opacity-10 border-[0.5px] text-[#4A90E2] border-white border-opacity-10"
                          : applicant?.user?.role?.name === "crew"
                          ? "bg-[#50E3C2] bg-opacity-10 border-[0.5px] text-[#50E3C2] border-white border-opacity-10"
                          : applicant?.user?.role?.name === "suppliers"
                          ? "bg-[#F5A623] bg-opacity-10 border-[0.5px] text-[#F5A623] border-white border-opacity-10"
                          : "bg-gray-700 text-white border-gray-700"
                      }`}
                        >
                          {applicant?.user?.role?.name}
                        </p>
                      )}
                    </div>
                  );
                })
              ) : (
                // No applications state
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-600 mb-4 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-light text-base font-medium mb-2">
                    No Applications
                  </h4>
                  <p className="text-xs text-light opacity-60">
                    No job applications have been received yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <Calendar />

          <div
            className="rounded bg-no-repeat bg-center bg-cover bg-[#071218] border-[0.75px] border-white border-opacity-10"
            style={{ backgroundImage: `url(${bgImg})` }}
          >
            <div className="p-4 pb-0 flex items-center justify-between mb-6">
              <h3 className="text-base sm:text-lg lg:text-2xl font-medium text-light">
                Messages
              </h3>
              <Link
                to={`/dashboard/${ROLES[user?.role_id]}/messages`}
                className="text-xs sm:text-sm text-light opacity-60"
              >
                View All
              </Link>
            </div>

            <div
              onWheel={preventParentScroll}
              className="px-4 pb-4 space-y-6 h-[calc(100vh-541px)] sm:h-[calc(100vh-561px)] overflow-y-auto scrollbar-custom"
            >
              {isLoadingChatList ? (
                // Loading skeleton
                Array.from({ length: 5 }).map((_, idx) => (
                  <MessageSkeleton key={idx} />
                ))
              ) : chatList?.length > 0 ? (
                // Actual chat list
                chatList?.map((chat) => {
                  return (
                    <div
                      key={chat.id}
                      onClick={() => {
                        navigate(
                          `/dashboard/${ROLES[user?.role_id]}/messages?user=${
                            chat?.sender?.handle
                          }`
                        );
                      }}
                      className={`flex items-center p-3 rounded cursor-pointer transition-colors ${
                        activeChatHandle === chat?.sender?.handle
                          ? "bg-[#0f283680]"
                          : "hover:bg-[#0f283680]"
                      }`}
                    >
                      <div className="flex-1 flex items-start justify-between gap-6">
                        <div className="flex items-start gap-3">
                          <img
                            src={chat?.sender?.avatar}
                            alt={`${chat?.sender?.first_name} ${chat?.sender?.last_name}`}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="space-y-1">
                            <p className="text-base font-medium text-light capitalize">
                              {`${chat?.sender?.first_name} ${chat?.sender?.last_name}`}
                            </p>
                            {chat.text && (
                              <p className="text-light text-sm font-light">
                                {chat?.sender_id == chat?.receiver_id
                                  ? "You: "
                                  : ""}
                                {chat.text}
                              </p>
                            )}
                          </div>
                        </div>

                        {chat.text && (
                          <div className="flex flex-col gap-1 items-end flex-1">
                            <p className="text-light opacity-70 text-xs font-light shrink-0">
                              {""}
                            </p>
                            {/* Unread messages */}
                            {/* <p className="w-[18px] h-[18px] rounded-full bg-primary flex items-center justify-center text-[#050E13] text-[10px]">
                              1
                            </p> */}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                // No messages state
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-600 mb-4 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-light text-base font-medium mb-2">
                    No Messages
                  </h4>
                  <p className="text-xs text-light opacity-60">
                    You don't have any messages yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YachtDashboardHome;
