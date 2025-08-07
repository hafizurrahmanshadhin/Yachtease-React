import { BiMapPin } from "react-icons/bi";
import { Link } from "react-router";
import circleCheckIcon from "../../assets/skill.svg";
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
import { ROLES } from "../../components/constant";
import UpdateCrewProfile from "../../components/crew-dashboard/UpdateCrewProfile";
import { useAuth } from "../../hook/auth.hook";

const CrewAccountOverview = () => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;

  return (
    <div className="w-full text-light">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium leading-9">
        Personal Profile
      </h2>
      <div className="py-4 sm:py-5 pr-6 sm:pr-12 flex items-start justify-between">
        <div className="flex sm:flex-row flex-col items-center justify-center gap-4 sm:gap-8 mt-1">
          <div className="w-24 sm:w-32 lg:w-40 h-24 sm:h-32 lg:h-40 rounded-full border-light border-4 overflow-hidden shrink-0">
            <img
              src={user?.avatar}
              alt={user?.first_name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-8 lg:gap-12">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-medium text-light mb-1 capitalize">
                {user.first_name} {user?.last_name}
              </h1>
            </div>
            <p className="text-sm sm:text-base text-light opacity-80 leading-6 mb-2 capitalize">
              {user?.profile?.designation ||
                ROLES[user?.role_id] ||
                "Not specified"}
            </p>
            {user?.location && (
              <div className="flex items-center gap-1 text-sm sm:text-base text-light opacity-80 leading-6 mb-4">
                <BiMapPin />
                {user?.location?.length > 30
                  ? user?.location.split(",").slice(0, 3).join(",") +
                    "..." +
                    user?.location.split(",").slice(-1)
                  : user?.location}
              </div>
            )}
          </div>
        </div>

        <UpdateCrewProfile />
      </div>
      <div className="flex items-start flex-col sm:flex-row gap-12 mt-6">
        <div className="w-full sm:w-[60%] flex flex-col justify-between gap-6">
          <section>
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              About
            </h2>
            <p className="text-light text-sm sm:text-base opacity-80 leading-6">
              {user?.profile?.bio || "Not specified"}
            </p>
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-5">
              Experience
            </h2>
            {user?.experience?.length > 0 ? (
              user?.experience?.map((exp, index) => (
                <div key={index} className="max-w-[516px] w-full mb-5">
                  <h3 className="text-light text-sm sm:text-base leading-6 opacity-80 mb-2 font-medium">
                    {exp.position} - {exp.company}
                  </h3>
                  <h3 className="text-light text-sm sm:text-base leading-6 opacity-80 mb-2 font-medium">
                    [{exp.from}] - [{exp.to}]
                  </h3>
                  <div
                    className="rich-text"
                    dangerouslySetInnerHTML={{ __html: exp.about }}
                  ></div>
                </div>
              ))
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                Not specified
              </p>
            )}
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Curriculum Vitae
            </h2>
            {user?.profile?.cv_url ? (
              <div className="border-[0.75px] border-light border-opacity-30 rounded p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={fileIcon} alt="icon" />
                  <div>
                    <h2 className="text-light text-xs sm:text-sm">
                      {user?.profile?.cv_url.substring(
                        user?.profile?.cv_url.lastIndexOf("/") + 1
                      )}
                    </h2>
                    {/* <p className="text-xs text-[#B5BCC1]">
                      {user?.curriculumVitae?.fileSize}
                    </p> */}
                  </div>
                </div>

                <Link
                  to={
                    user?.profile?.cv_url &&
                    `${import.meta.env.VITE_BASE_URL}/storage/${
                      user?.profile?.cv_url
                    }`
                  }
                  target="_blank"
                  className="btn text-xs text-[#B5BCC1] flex items-center gap-2 px-0"
                >
                  <img src={downloadIcon} alt="icon" />
                  Download
                </Link>
              </div>
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                Not specified
              </p>
            )}
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Reviews & Ratings
            </h2>
            {user?.reviews?.length > 0 ? (
              user?.reviews?.map((review) => (
                <div
                  key={review.id}
                  className="border-[0.75px] border-light rounded-lg border-opacity-30 p-6"
                >
                  <div className="flex items-center gap-4 mb-2">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="font-medium text-light text-base sm:text-lg mb-1">
                        {review.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-light opacity-80">
                        {review.role}
                      </p>
                    </div>
                    <span className="text-light text-xs sm:text-sm opacity-80 ml-auto">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-xs sm:text-base text-light opacity-80 leading-6 py-4">
                    {review.comment}
                  </p>
                  <div className="flex items-center gap-1.5 w-4 sm:w-5 h-4 sm:h-5">
                    {[...Array(review.rating)].map((_, i) => (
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
                Not specified
              </p>
            )}
          </section>
        </div>

        <div className="flex flex-row sm:flex-col gap-6 justify-between flex-wrap">
          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Contact Information
            </h2>

            {user?.phone_number || user?.email || user?.profile?.web ? (
              <div className="space-y-3">
                {user?.phone_number && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                    <img src={phoneIcon} alt="icon" />
                    {user?.phone_number}
                  </div>
                )}
                {user?.email && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                    <img src={envelopIcon} alt="icon" />
                    {user?.email}
                  </div>
                )}
                {user?.profile?.web && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                    <img src={globeIcon} alt="icon" />
                    {user?.profile?.web}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                Not specified
              </p>
            )}
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Language
            </h2>
            <ul className="list-disc list-inside flex justify-between items-center flex-wrap gap-2">
              {user?.languages?.length > 0 ? (
                user?.languages?.map((lang) => (
                  <li key={lang.name} className="text-xs sm:text-sm text-light">
                    {lang.name}
                  </li>
                ))
              ) : (
                <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                  Not specified
                </p>
              )}
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Skills
            </h2>
            <div className="text-xs sm:text-sm text-light space-y-2">
              {user?.skills?.length > 0 ? (
                user?.skills?.map((skill) => (
                  <p key={skill.slug} className="flex items-center gap-3">
                    <img
                      src={circleCheckIcon}
                      className="flex-shrink-0"
                      alt="icon"
                    />
                    {skill.name}
                  </p>
                ))
              ) : (
                <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                  Not specified
                </p>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Certifications
            </h2>
            <div className="text-xs sm:text-sm text-light space-y-2">
              {user?.certificates?.length > 0 ? (
                user?.certificates?.map((certificate) => (
                  <p key={certificate.slug} className="flex items-center gap-3">
                    <img
                      src={circleCheckIcon}
                      className="flex-shrink-0"
                      alt="icon"
                    />{" "}
                    {certificate.name}
                  </p>
                ))
              ) : (
                <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                  Not specified
                </p>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Social Media Links
            </h2>
            {user?.profile?.linkedin ||
            user?.profile?.youtube ||
            user?.profile?.instagram ||
            user?.profile?.facebook ? (
              <div className="flex gap-4">
                {user?.profile?.linkedin && (
                  <a
                    href={user?.profile?.linkedin}
                    target="_blank"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={linkedinIcon} alt="icon" />
                  </a>
                )}
                {user?.profile?.youtube && (
                  <a
                    href={user?.profile?.youtube}
                    target="_blank"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={youtubeIcon} alt="icon" />
                  </a>
                )}
                {user?.profile?.instagram && (
                  <a
                    href={user?.profile?.instagram}
                    target="_blank"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={instagramIcon} alt="icon" />
                  </a>
                )}
                {user?.profile?.facebook && (
                  <a
                    href={user?.profile?.facebook}
                    target="_blank"
                    className="text-gray-400 hover:text-white"
                  >
                    <img src={facebookIcon} alt="icon" />
                  </a>
                )}
              </div>
            ) : (
              <p className="text-light text-sm sm:text-base opacity-80 leading-6">
                Not specified
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
export default CrewAccountOverview;
