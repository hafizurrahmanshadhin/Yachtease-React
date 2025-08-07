import { useMakeYachtSupplierFavorite } from "@/hook/yacht-suppliers.hook";
import { Link } from "react-router";
import locationIcon from "../assets/location.svg";

const SupplierCard = ({ supplier }) => {
  const { mutate: makeFavorite } = useMakeYachtSupplierFavorite();

  const supplierData = {
    name:
      supplier?.business_name ||
      `${supplier?.first_name || ""} ${supplier?.last_name || ""}`.trim() ||
      "Unknown Supplier",
    location: supplier?.location || "Location not specified",
    avatar:
      supplier?.avatar ||
      "https://robynatfloat.softvencefsd.xyz/assets/dev/image/avatar.jpg",
    businessCategory: supplier?.business_category || "General Supplier",
    rating: 4.5, // Hardcoded for now since not provided by API
    description: supplier?.profile?.bio || "No description available",
    id: supplier?.id,
    latitude: supplier?.profile?.latitude,
    longitude: supplier?.profile?.longitude,
    isFavorite: supplier?.is_favorite,
  };

  return (
    <div className="p-5 rounded-lg border-[0.75px] border-light border-opacity-30">
      <div className="flex items-start sm:flex-row flex-col gap-6">
        <div className="w-28 h-28 rounded ">
          <img
            src={supplierData.avatar}
            alt={supplierData.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 sm:w-max w-full">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg sm:text-xl lg:text-2xl text-light font-medium capitalize">
                {supplierData.name}
              </h3>
              <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 mt-2.5">
                <div className="flex items-center gap-1">
                  <img src={locationIcon} alt="icon" />
                  <span className="text-xs text-light max-w-xs">
                    {supplierData.location}
                  </span>
                </div>
                {/* <div className="flex items-center gap-1">
                  <img src={starIcon} className="w-2.5" alt="icon" />
                  <span className="text-xs text-light">
                    {supplierData.rating}
                  </span>
                </div> */}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-4 py-2 bg-[#091820] text-light rounded-full text-xs sm:text-sm border-[0.75px] border-light border-opacity-10">
                {supplierData.businessCategory}
              </span>
              <button
                className="text-yellow-400"
                onClick={() => makeFavorite(supplier)}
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
                      fill={supplierData.isFavorite ? "#F9FD9E" : "none"}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
          <p className="py-4 text-sm sm:text-base text-light leading-6 opacity-80 truncate max-w-sm">
            {supplierData.description}
          </p>
          <Link
            to={`/dashboard/yacht/suppliers/supplier-details/${supplierData.id}`}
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

export default SupplierCard;
