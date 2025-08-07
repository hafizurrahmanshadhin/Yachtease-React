import backIcon from '@/assets/back.svg';
import breadcamIcon from '@/assets/breadcam-arrow.svg';
import checkIcon from '@/assets/check.svg';
import circleCheckIcon from '@/assets/circle-check.svg';
import crossIcon from '@/assets/cross2.svg';
import downloadIcon from '@/assets/download.svg';
import envelopIcon from '@/assets/envelop.svg';
import facebookIcon from '@/assets/facebook.svg';
import fileIcon from '@/assets/file.svg';
import globeIcon from '@/assets/globe.svg';
import instagramIcon from '@/assets/insta.svg';
import linkedinIcon from '@/assets/linkedin.svg';
import phoneIcon from '@/assets/phone.svg';
import starIcon from '@/assets/star.svg';
import youtubeIcon from '@/assets/youtube.svg';
import { useAuth } from '@/hook/auth.hook';
import { navigateToMessages } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { BiMapPin } from 'react-icons/bi';
import { Link, useLocation, useNavigate, useParams } from 'react-router';

const applicants = [
  {
    id: 1,
    status: 'all',
    name: 'Floyd Miles',
    role: 'Captain',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    message:
      'I hope this message finds you well. I am writing to express my interest in the Yacht Captain position for your upcoming two-week charter in the Bahamas, as advertised.',
    matchesRequirements: true,
    sentTime: 'Sent 1 day ago',
    location: 'Los Angeles, California',
    about:
      'With over 8 years of experience as a Yacht Captain, I specialize in navigating luxury yachts in the Bahamas and Mediterranean.',
    experience: [
      {
        title: 'Luxury Yacht Captain',
        company: 'Bahamas, Mediterranean, Caribbean',
        date: '[20 Sep 2021 - 20 Sep 2024]',
        description: [
          'Operated luxury yachts in local and international waters',
          'Managed crew and resource needs, ensuring smooth operations',
        ],
      },
    ],
    languages: ['English', 'Spanish', 'French'],
    skills: ['Navigation', 'Leadership', 'Safety Protocols'],
    certifications: [
      'STCW Certification',
      "Master Captain's License",
      'First Aid & CPR Certified',
    ],
    curriculumVitae: {
      fileName: 'Wade_Warren_CV.pdf',
      fileSize: '256 KB',
      downloadLink: 'https://example.com/files/Wade_Warren_CV.pdf',
    },
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      instagram: '#',
      facebook: '#',
    },
    contactInfo: {
      phone: '(201) 555-0124',
      email: 'wade.warren@example.com',
      website: 'www.oceanexperience.com',
    },
    reviews: [
      {
        id: 1,
        name: 'Ronald Richards',
        role: 'Yacht Owners',
        rating: 5,
        date: 'Apr 23, 2024',
        comment:
          'They provide spec-friendly cleaning that is both effective and safe to the environment.',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 2,
    status: 'favorite',
    name: 'Cody Fisher',
    role: 'Chief Engineer',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80',
    message:
      "I'm excited to apply for the Marine Engineer role. My experience with vessel maintenance and mechanical systems aligns perfectly with your needs.",
    matchesRequirements: true,
    sentTime: 'Sent 3 days ago',
    location: 'Miami, Florida',
    about:
      "A skilled Marine Engineer with over 6 years of hands-on experience maintaining large vessels' propulsion systems.",
    experience: [
      {
        title: 'Senior Marine Engineer',
        company: 'Oceanic Systems',
        date: '[15 Jan 2020 - Present]',
        description: [
          'Led maintenance teams for engine overhauls',
          'Ensured compliance with maritime safety standards',
        ],
      },
    ],
    languages: ['English', 'German'],
    skills: ['Mechanical Systems', 'Troubleshooting', 'Safety Compliance'],
    certifications: ['Marine Engineering License', 'Advanced Safety Training'],
    curriculumVitae: {
      fileName: 'Shamim_Hosan_CV.pdf',
      fileSize: '256 KB',
      downloadLink: 'https://example.com/files/Wade_Warren_CV.pdf',
    },
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      instagram: '#',
      facebook: '#',
    },
    contactInfo: {
      phone: '(305) 555-0184',
      email: 'jenny.wilson@example.com',
      website: 'www.maritimepro.com',
    },
    reviews: [
      {
        id: 1,
        name: 'Courtney Henry',
        role: 'Yacht Owners',
        rating: 4,
        date: 'May 14, 2023',
        comment:
          'Jenny is detail-oriented and ensures all equipment operates flawlessly.',
        avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2.5&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 3,
    status: 'favorite',
    name: 'Eleanor Pena',
    role: 'Chief Stewardess',
    avatar:
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80',
    message:
      'I’m applying for the Deckhand role, bringing strong teamwork skills and experience in vessel operations.',
    matchesRequirements: false,
    sentTime: 'Sent 5 hours ago',
    location: 'San Diego, California',
    about:
      'Enthusiastic Deckhand with expertise in line handling, maintenance, and guest services on luxury yachts.',
    experience: [
      {
        title: 'Junior Deckhand',
        company: 'Pacific Yachts',
        date: '[10 Mar 2019 - 01 Dec 2023]',
        description: [
          'Assisted with docking procedures',
          'Performed regular deck maintenance',
        ],
      },
    ],
    languages: ['English'],
    skills: ['Line Handling', 'Guest Services', 'Deck Maintenance'],
    certifications: ['Basic Safety Training', 'Vessel Security Awareness'],
    curriculumVitae: {
      fileName: 'Tarek_Mahmud_CV.pdf',
      fileSize: '256 KB',
      downloadLink: 'https://example.com/files/Wade_Warren_CV.pdf',
    },
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      instagram: '#',
      facebook: '#',
    },
    contactInfo: {
      phone: '(858) 555-0193',
      email: 'cameron.williamson@example.com',
      website: 'www.deckproservices.com',
    },
    reviews: [
      {
        id: 1,
        name: 'Leslie Alexander',
        role: 'Yacht Supplier',
        rating: 5,
        date: 'Feb 10, 2024',
        comment:
          'Cameron’s attention to safety and team coordination is outstanding.',
        avatar:
          'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 4,
    status: 'favorite',
    name: 'Albert Flores',
    role: 'Head Chef',
    avatar:
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80',
    message:
      'I’m applying for the Deckhand role, bringing strong teamwork skills and experience in vessel operations.',
    matchesRequirements: false,
    sentTime: 'Sent 5 hours ago',
    location: 'San Diego, California',
    about:
      'Enthusiastic Deckhand with expertise in line handling, maintenance, and guest services on luxury yachts.',
    experience: [
      {
        title: 'Junior Deckhand',
        company: 'Pacific Yachts',
        date: '[10 Mar 2019 - 01 Dec 2023]',
        description: [
          'Assisted with docking procedures',
          'Performed regular deck maintenance',
        ],
      },
    ],
    languages: ['English'],
    skills: ['Line Handling', 'Guest Services', 'Deck Maintenance'],
    certifications: ['Basic Safety Training', 'Vessel Security Awareness'],
    curriculumVitae: {
      fileName: 'Tarek_Mahmud_CV.pdf',
      fileSize: '256 KB',
      downloadLink: 'https://example.com/files/Wade_Warren_CV.pdf',
    },
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      instagram: '#',
      facebook: '#',
    },
    contactInfo: {
      phone: '(858) 555-0193',
      email: 'cameron.williamson@example.com',
      website: 'www.deckproservices.com',
    },
    reviews: [
      {
        id: 1,
        name: 'Leslie Alexander',
        role: 'Yacht Supplier',
        rating: 5,
        date: 'Feb 10, 2024',
        comment:
          'Cameron’s attention to safety and team coordination is outstanding.',
        avatar:
          'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80',
      },
    ],
  },
];

const ExploreDetails = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { id } = useParams();
  const location = useLocation();
  const [applicant, setApplicant] = useState(null);

  useEffect(() => {
    const foundApplicant = applicants.find((app) => app.id === parseInt(id));
    setApplicant(foundApplicant);
  }, [id]);

  const handleStartConversation = () => {
    const targetUser = {
      id: applicant?.id,
      handle: applicant?.name?.toLowerCase().replace(/\s+/g, '-'), // Generate handle from name
      first_name: applicant?.name?.split(' ')[0],
      last_name: applicant?.name?.split(' ').slice(1).join(' '),
      avatar: applicant?.avatar,
    };

    navigateToMessages(navigate, user, targetUser, queryClient);
  };

  const [breadcrumbLabel, setBreadcrumbLabel] = useState('Freelancer');

  if (!applicant) {
    return <div>Loading...</div>;
  }
  // Determine details path dynamically
  const detailsPath =
    breadcrumbLabel === 'Crew'
      ? `/dashboard/yacht/crews/crew-details/${id}`
      : `/dashboard/yacht/freelancers/freelancer-details/${id}`;

  return (
    <div className="">
      <div className="p-4 sm:p-5 pb-6 sm:pb-12 rounded border-[0.75px] border-light border-opacity-30">
        <div className="flex items-center gap-6">
          <div
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-primary font-medium text-sm sm:text-base cursor-pointer"
          >
            <img src={backIcon} alt="icon" />
            Back
          </div>
          <div className="flex items-center gap-2 text-light">
            <Link to={`/dashboard/yacht/${breadcrumbLabel.toLowerCase()}s/`}>
              {breadcrumbLabel}
            </Link>

            <img src={breadcamIcon} alt="" className="w-4 h-4" />

            {/* Dynamic Details Link */}
            <Link to={detailsPath}>{breadcrumbLabel} Details</Link>
          </div>
        </div>

        <div className="flex sm:flex-row flex-col items-start justify-center gap-4 sm:gap-8 mt-1">
          <div className="w-24 sm:w-32 lg:w-40 h-24 sm:h-32 lg:h-40 rounded-full border-light border-4 overflow-hidden shrink-0">
            <img
              src={applicant.avatar}
              alt={applicant.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-8 lg:gap-12">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-medium text-light mb-1">
                {applicant.name}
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
              {applicant.role}
            </p>
            {applicant.location && (
              <div className="flex items-center gap-1 text-sm sm:text-base text-light opacity-80 leading-6 mb-4">
                <BiMapPin />
                {applicant.location}
              </div>
            )}

            <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8">
              <button
                onClick={handleStartConversation}
                className="btn w-full sm:w-max px-3 lg:px-5 py-2 lg:py-3.5 gap-2 lg:gap-3 rounded border border-primary flex items-center justify-center text-primary text-base font-medium"
              >
                <img src={checkIcon} alt="icon" />
                <p className="text-xs sm:text-sm lg:text-base">
                  Start a Conversation
                </p>
              </button>
              <button className="btn w-full sm:w-max px-3 lg:px-5 py-2 lg:py-3.5 gap-2 lg:gap-3 rounded border border-light flex items-center justify-center text-light text-base font-medium">
                <img src={crossIcon} alt="icon" />
                <p className="text-xs sm:text-sm lg:text-base">
                  Decline Application
                </p>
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
              {applicant.about}
            </p>
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Experience
            </h2>
            {applicant.experience?.map((exp, index) => (
              <div key={index} className="max-w-[516px] w-full">
                <h3 className="text-light text-sm sm:text-base leading-6 opacity-80 mb-2">
                  {exp.title} - {exp.company}
                </h3>
                <h3 className="text-light text-sm sm:text-base leading-6 opacity-80 mb-2">
                  {exp.date}
                </h3>
                <ul className="list-disc list-inside gap-1">
                  {exp?.description?.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-light text-xs sm:text-sm leading-6 opacity-80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Curriculum Vitae
            </h2>
            <div className="border-[0.75px] border-light border-opacity-30 rounded p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src={fileIcon} alt="icon" />
                <div>
                  <h2 className="text-light text-xs sm:text-sm">
                    {applicant?.curriculumVitae?.fileName}
                  </h2>
                  <p className="text-xs text-[#B5BCC1]">
                    {applicant?.curriculumVitae?.fileSize}
                  </p>
                </div>
              </div>

              <button className="btn text-xs text-[#B5BCC1] flex items-center gap-2 px-0">
                <img src={downloadIcon} alt="icon" />
                Download
              </button>
            </div>
          </section>

          <section className="max-w-[560px] w-full">
            <h2 className="text-lg sm:text-xl font-medium text-light mb-3">
              Reviews & Ratings
            </h2>
            {applicant.reviews?.map((review) => (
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
            ))}
          </section>
        </div>

        <div className="flex flex-row sm:flex-col gap-6 justify-between flex-wrap">
          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Contact Information
            </h2>
            {applicant.contactInfo && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                  <img src={phoneIcon} alt="icon" />
                  {applicant.contactInfo.phone}
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                  <img src={envelopIcon} alt="icon" />
                  {applicant.contactInfo.email}
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-light opacity-90">
                  <img src={globeIcon} alt="icon" />
                  {applicant.contactInfo.website}
                </div>
              </div>
            )}
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Language
            </h2>
            <ul className="list-disc list-inside flex justify-between items-center flex-wrap gap-2">
              {applicant.languages?.map((lang) => (
                <li key={lang} className="text-xs sm:text-sm text-light">
                  {lang}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Skills
            </h2>
            <div className="text-xs sm:text-sm text-light space-y-2">
              {applicant.skills?.map((skill) => (
                <p key={skill} className="flex items-center gap-3">
                  <img
                    src={circleCheckIcon}
                    className="flex-shrink-0"
                    alt="icon"
                  />
                  {skill}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Certifications
            </h2>
            <div className="text-xs sm:text-sm text-light space-y-2">
              {applicant.certifications?.map((cert) => (
                <p key={cert} className="flex items-center gap-3">
                  {' '}
                  <img
                    src={circleCheckIcon}
                    className="flex-shrink-0"
                    alt="icon"
                  />{' '}
                  {cert}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-light font-medium mb-4">
              Social Media Links
            </h2>
            <div className="flex gap-4">
              <Link
                to={applicant.socialLinks?.linkedin}
                className="text-gray-400 hover:text-white"
              >
                <img src={linkedinIcon} alt="icon" />
              </Link>
              <Link
                to={applicant.socialLinks?.twitter}
                className="text-gray-400 hover:text-white"
              >
                <img src={youtubeIcon} alt="icon" />
              </Link>
              <Link
                to={applicant.socialLinks?.instagram}
                className="text-gray-400 hover:text-white"
              >
                <img src={instagramIcon} alt="icon" />
              </Link>
              <Link
                to={applicant.socialLinks?.facebook}
                className="text-gray-400 hover:text-white"
              >
                <img src={facebookIcon} alt="icon" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
export default ExploreDetails;
