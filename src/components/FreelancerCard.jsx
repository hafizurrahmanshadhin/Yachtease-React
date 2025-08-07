import { Link } from 'react-router';

const FreelancerCard = ({ freelancer }) => {
  return (
    <div className="p-5 rounded-lg border-[0.75px] border-light border-opacity-30">
      <div className="flex items-start gap-6 sm:flex-row flex-col">
        <img
          src={freelancer?.avatar}
          alt="Yacht"
          className="w-28 h-28 rounded object-cover"
        />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg sm:text-xl lg:text-2xl text-light font-medium capitalize">
                {freelancer?.first_name} {freelancer?.last_name}
              </h3>
              <div className="flex items-center gap-8 mt-2.5">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-light">
                    {freelancer?.email}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="py-4 text-sm sm:text-base text-light leading-6 opacity-80">
            {freelancer?.details}
          </p>
          <Link
            to={`/dashboard/yacht/freelancers/freelancer-details/${freelancer?.id}`}
          >
            <button className="btn btn-outline text-primary border border-primary text-xs sm:text-sm px-4 py-2">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FreelancerCard;
