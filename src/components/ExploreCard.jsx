import { useLocation, useNavigate } from 'react-router';

const ExploreCard = ({ id, name, designation, details }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigateToDetails = () => {
    if (location.pathname === `/dashboard/yacht/crews`) {
      navigate(`/dashboard/yacht/crews/crew-details/${id}`);
    } else if (location.pathname === `/dashboard/yacht/freelancers`) {
      navigate(`/dashboard/yacht/freelancers/freelancer-details/${id}`);
    }
  };
  console.log(location.pathname);
  return (
    <div className="p-5 rounded-lg border-[0.75px] border-light border-opacity-30">
      <div className="flex items-start gap-6 sm:flex-row flex-col">
        <img
          src="https://images.unsplash.com/photo-1540946485063-a40da27545f8?auto=format&fit=crop&w=100&h=100"
          alt="Yacht"
          className="w-28 h-28 rounded object-cover"
        />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg sm:text-xl lg:text-2xl text-light font-medium">
                {name}
              </h3>
              <div className="flex items-center gap-8 mt-2.5">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-light">{designation}</span>
                </div>
              </div>
            </div>
          </div>
          <p className="py-4 text-sm sm:text-base text-light leading-6 opacity-80">
            {details}
          </p>
          <div onClick={handleNavigateToDetails}>
            <button className="btn btn-outline text-primary border border-primary text-xs sm:text-sm px-4 py-2">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreCard;
