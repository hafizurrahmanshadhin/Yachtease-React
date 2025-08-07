import FreelancerDetailsSkeleton from "@/components/FreelancerDetailsSkeleton";
import { useAuth } from "@/hook/auth.hook";
import { useGetYachtSingleFreelancer } from "@/hook/yacht-freelancers.hook";
import { navigateToMessages } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { BiMapPin } from "react-icons/bi";
import { Link, useNavigate, useParams } from "react-router";
import backIcon from "../../assets/back.svg";
import breadcamIcon from "../../assets/breadcam-arrow.svg";
import circleCheckIcon from "../../assets/circle-check.svg";
import downloadIcon from "../../assets/download.svg";
import envelopIcon from "../../assets/envelop.svg";
import facebookIcon from "../../assets/facebook.svg";
import fileIcon from "../../assets/file.svg";
import globeIcon from "../../assets/globe.svg";
import instagramIcon from "../../assets/insta.svg";
import linkedinIcon from "../../assets/linkedin.svg";
import phoneIcon from "../../assets/phone.svg";
import starIcon from "../../assets/star.svg";
import youtubeIcon from "../../assets/youtube.svg";

const FreelancerDetails = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { id } = useParams();
  const {
    data: freelancer,
    isLoading,
    error,
  } = useGetYachtSingleFreelancer(id);

  const handleMessage = () => {
    const targetUser = {
      id: freelancer?.id,
      handle: freelancer?.handle,
      first_name: freelancer?.first_name,
      last_name: freelancer?.last_name,
      avatar: freelancer?.avatar,
    };

    navigateToMessages(navigate, user, targetUser, queryClient);
  };

  // Show skeleton while loading
  if (isLoading) {
    return <FreelancerDetailsSkeleton />;
  }

  // Show error state
  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-400 mb-4">Failed to load freelancer details</p>
        <Link
          to="/dashboard/yacht/freelancers/"
          className="text-primary hover:underline"
        >
          Back to Freelancer List
        </Link>
      </div>
    );
  }

  // Show not found state
  if (!freelancer || !freelancer.id) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400 mb-4">Freelancer not found</p>
        <Link
          to="/dashboard/yacht/freelancers/"
          className="text-primary hover:underline"
        >
          Back to Freelancer List
        </Link>
      </div>
    );
  }

  // Helper function to get full name
  const getFullName = () => {
    const firstName = freelancer?.first_name || "";
    const lastName = freelancer?.last_name || "";
    return `${firstName} ${lastName}`.trim() || "Name not available";
  };

  // Helper function to get CV filename from URL
  const getCVFileName = () => {
    if (!freelancer?.profile?.cv_url) return "No CV available";
    const fileName = freelancer.profile.cv_url.split("/").pop();
    return fileName || "CV.pdf";
  };

  // Helper function to get CV file size (mock for now)
  const getCVFileSize = () => {
    return "256 KB"; // This would need to be fetched from the server
  };

  return (
    <>
      <div className="p-4 sm:p-5 pb-6 sm:pb-12 rounded border-[0.75px] border-light border-opacity-30">
        <div className="flex items-center gap-6 mb-4">
          <Link
            to="/dashboard/yacht/freelancers/"
            className="flex items-center text-primary font-medium text-sm sm:text-base"
          >
            <img src={backIcon} alt="icon" className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm">Back</span>
          </Link>
          <div className="flex items-center gap-2 text-light text-xs sm:text-sm">
            <Link to={`/dashboard/yacht/freelancers/`}>Freelancers</Link>
            <img
              src={breadcamIcon}
              alt="icon"
              className="w-3 h-3 sm:w-4 sm:h-4"
            />
            <Link to={`/dashboard/yacht/freelancers/freelancer-details/${id}`}>
              Freelancer Details
            </Link>
          </div>
        </div>

        <div className="flex sm:flex-row flex-col items-start justify-center gap-4 sm:gap-8 mt-1">
          <div className="w-24 sm:w-32 lg:w-40 h-24 sm:h-32 lg:h-40 rounded-full border-light border-4 overflow-hidden shrink-0 mx-auto sm:mx-0">
            <img
              src={
                freelancer?.avatar ||
                "https://via.placeholder.com/160x160?text=No+Image"
              }
              alt={getFullName()}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-8 lg:gap-12">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-medium text-light mb-1">
                {getFullName()}
              </h1>
              <div className="flex items-center gap-1.5 w-4 sm:w-5 h-4 sm:h-5">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={starIcon}
                    alt="icon"
                    className="w-full h-full"
                  />
                ))}
              </div>
            </div>
            <p className="text-sm sm:text-base text-light opacity-80 leading-6 mb-2">
              {freelancer?.role || "Role not specified"}
            </p>
            {freelancer.location && (
              <div className="flex items-center gap-1 text-sm sm:text-base text-light opacity-80 leading-6 mb-4">
                <BiMapPin />
                {freelancer.location.length > 30
                  ? freelancer.location.split(",").slice(0, 3).join(",") +
                    "..." +
                    freelancer.location.split(",").slice(-1)
                  : freelancer.location}
              </div>
            )}

            <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8">
              <button
                onClick={handleMessage}
                className="btn w-full sm:w-max px-3 lg:px-5 py-2 lg:py-3.5 gap-2 lg:gap-3 rounded border border-white flex items-center justify-center text-white text-base font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M13.8841 1.66797C16.6591 1.66797 18.7516 3.93214 18.7516 6.93464V12.658C18.7516 14.1946 18.2083 15.583 17.2208 16.568C16.335 17.4505 15.1858 17.918 13.8975 17.918H5.68663C4.40079 17.918 3.25246 17.4513 2.36579 16.568C1.37829 15.583 0.834961 14.1946 0.834961 12.658V6.93464C0.834961 3.93214 2.92746 1.66797 5.70246 1.66797H13.8841ZM13.8841 2.91797H5.70246C3.60663 2.91797 2.08496 4.60714 2.08496 6.93464V12.658C2.08496 13.8605 2.49829 14.9346 3.24829 15.6821C3.89496 16.328 4.73913 16.668 5.68913 16.668H13.8841C13.8858 16.6663 13.8925 16.668 13.8975 16.668C14.8483 16.668 15.6916 16.328 16.3383 15.6821C17.0891 14.9346 17.5016 13.8605 17.5016 12.658V6.93464C17.5016 4.60714 15.98 2.91797 13.8841 2.91797ZM15.1975 6.7753C15.415 7.0428 15.3741 7.43614 15.1066 7.65447L11.4033 10.6645C10.935 11.0361 10.375 11.222 9.81579 11.222C9.2583 11.222 8.70246 11.0378 8.23746 10.6695L4.49996 7.65614C4.23079 7.43947 4.18913 7.0453 4.40496 6.77697C4.62246 6.50947 5.01579 6.46697 5.28413 6.6828L9.01829 9.6928C9.48746 10.0645 10.1483 10.0645 10.6208 9.68947L14.3175 6.68447C14.5858 6.4653 14.9791 6.50697 15.1975 6.7753Z"
                    fill="white"
                  />
                </svg>
                <p className="text-xs sm:text-sm lg:text-base">Message</p>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start flex-col sm:flex-row gap-12 mt-6">
        <div className="w-full sm:w-[60%] flex flex-col justify-between gap-6">
          <section>
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              About
            </h2>
            <p className="text-light text-sm sm:text-base opacity-80 leading-6">
              {freelancer?.profile?.bio || "No biography available"}
            </p>
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-5">
              Experience
            </h2>
            {freelancer?.experience?.length > 0 ? (
              freelancer?.experience?.map((exp, index) => (
                <div key={index} className="max-w-[516px] w-full mb-5">
                  <h3 className="text-light text-sm sm:text-base leading-6 opacity-80 mb-2 font-medium">
                    {exp.position || "Position not specified"} -{" "}
                    {exp.company || "Company not specified"}
                  </h3>
                  <h3 className="text-light text-sm sm:text-base leading-6 opacity-80 mb-2 font-medium">
                    [{exp.from || "Start date not specified"}] - [
                    {exp.to || "End date not specified"}]
                  </h3>
                  <div
                    className="rich-text"
                    dangerouslySetInnerHTML={{
                      __html: exp.about || "No description available",
                    }}
                  ></div>
                </div>
              ))
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                No experience information available
              </p>
            )}
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Curriculum Vitae
            </h2>
            {freelancer?.profile?.cv_url ? (
              <div className="border-[0.75px] border-light border-opacity-30 rounded p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={fileIcon} alt="icon" />
                  <div>
                    <h2 className="text-light text-xs sm:text-sm">
                      {getCVFileName()}
                    </h2>
                    <p className="text-xs text-[#B5BCC1]">{getCVFileSize()}</p>
                  </div>
                </div>

                <a
                  href={`${import.meta.env.VITE_BASE_URL}/storage/${
                    freelancer?.profile?.cv_url
                  }`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn text-xs text-[#B5BCC1] flex items-center gap-2 px-0 hover:text-primary"
                >
                  <img src={downloadIcon} alt="icon" />
                  Download
                </a>
              </div>
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                No CV available
              </p>
            )}
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Reviews & Ratings
            </h2>
            {freelancer?.reviews?.length > 0 ? (
              freelancer?.reviews?.map((review) => (
                <div
                  key={review.id}
                  className="border-[0.75px] border-light rounded-lg border-opacity-30 p-6"
                >
                  <div className="flex items-center gap-4 mb-2">
                    <img
                      src={
                        review.avatar ||
                        "https://via.placeholder.com/48x48?text=Avatar"
                      }
                      alt={review.name || "Reviewer"}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="font-medium text-light text-base sm:text-lg mb-1">
                        {review.name || "Anonymous reviewer"}
                      </h3>
                      <p className="text-xs sm:text-sm text-light opacity-80">
                        {review.role || "Role not specified"}
                      </p>
                    </div>
                    <span className="text-light text-xs sm:text-sm opacity-80 ml-auto">
                      {review.date || "Date not available"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-base text-light opacity-80 leading-6 py-4">
                    {review.comment || "No review comment available"}
                  </p>
                  <div className="flex items-center gap-1.5 w-4 sm:w-5 h-4 sm:h-5">
                    {[...Array(review.rating || 0)].map((_, i) => (
                      <img
                        key={i}
                        src={starIcon}
                        alt="icon"
                        className="w-full h-full"
                      />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                No reviews available yet
              </p>
            )}
          </section>
        </div>

        <div className="flex flex-row sm:flex-col gap-6 justify-between flex-wrap">
          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Contact Information
            </h2>

            {freelancer?.phone_number ||
            freelancer?.email ||
            freelancer?.profile?.web ? (
              <div className="space-y-3">
                {freelancer?.phone_number && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                    <img src={phoneIcon} alt="icon" />
                    {freelancer?.phone_number}
                  </div>
                )}
                {freelancer?.email && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                    <img src={envelopIcon} alt="icon" />
                    {freelancer?.email}
                  </div>
                )}
                {freelancer?.profile?.web && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                    <img src={globeIcon} alt="icon" />
                    {freelancer?.profile?.web}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                No contact information available
              </p>
            )}
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Language
            </h2>
            <ul className="list-disc list-inside flex justify-between items-center flex-wrap gap-2">
              {freelancer?.languages?.length > 0 ? (
                freelancer?.languages?.map((lang) => (
                  <li key={lang.name} className="text-xs sm:text-sm text-light">
                    {lang.name || "Language not specified"}
                  </li>
                ))
              ) : (
                <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                  No languages specified
                </p>
              )}
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Skills
            </h2>
            <div className="text-xs sm:text-sm text-light space-y-2">
              {freelancer?.skills?.length > 0 ? (
                freelancer?.skills?.map((skill) => (
                  <p key={skill.slug} className="flex items-center gap-3">
                    <img
                      src={circleCheckIcon}
                      className="flex-shrink-0"
                      alt="icon"
                    />
                    {skill.name || "Skill not specified"}
                  </p>
                ))
              ) : (
                <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                  No skills listed
                </p>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Certifications
            </h2>
            <div className="text-xs sm:text-sm text-light space-y-2">
              {freelancer?.certificates?.length > 0 ? (
                freelancer?.certificates?.map((certificate) => (
                  <p key={certificate.slug} className="flex items-center gap-3">
                    <img
                      src={circleCheckIcon}
                      className="flex-shrink-0"
                      alt="icon"
                    />{" "}
                    {certificate.name || "Certificate not specified"}
                  </p>
                ))
              ) : (
                <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                  No certifications listed
                </p>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Social Media Links
            </h2>
            {freelancer?.profile?.linkedin ||
            freelancer?.profile?.youtube ||
            freelancer?.profile?.instagram ||
            freelancer?.profile?.facebook ? (
              <div className="flex gap-4">
                {freelancer?.profile?.linkedin && (
                  <a
                    href={freelancer?.profile?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={linkedinIcon} alt="LinkedIn" />
                  </a>
                )}
                {freelancer?.profile?.youtube && (
                  <a
                    href={freelancer?.profile?.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={youtubeIcon} alt="YouTube" />
                  </a>
                )}
                {freelancer?.profile?.instagram && (
                  <a
                    href={freelancer?.profile?.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={instagramIcon} alt="Instagram" />
                  </a>
                )}
                {freelancer?.profile?.facebook && (
                  <a
                    href={freelancer?.profile?.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={facebookIcon} alt="Facebook" />
                  </a>
                )}
              </div>
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                No social media links available
              </p>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default FreelancerDetails;
