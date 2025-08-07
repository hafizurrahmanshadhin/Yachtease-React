import { useAuth } from '@/hook/auth.hook';
import { navigateToMessages } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { BiMapPin } from 'react-icons/bi';
import { Link, useNavigate, useParams } from 'react-router';
import backIcon from '../../assets/back.svg';
import breadcamIcon from '../../assets/breadcam-arrow.svg';
import starIcon from '../../assets/star.svg';
import supplierImage1 from '../../assets/supplierGallery.svg';
import supplierImage2 from '../../assets/supplierImage2.svg';
import supplierImage3 from '../../assets/supplierImage3.svg';
import ProductCard from '../../components/ProductCard';
import ServiceCard from '../../components/supplier-dashboard/ServiceCard';
import { useGetYachtSingleSupplier } from '../../hook/yacht-suppliers.hook';

const normalizeSupplierData = (supplier) => {
  if (!supplier) return null;

  return {
    ...supplier,
    services: supplier.services || [],
    products: supplier.products || [],
    reviews: supplier.reviews || [],
    contactInfo: supplier.contactInfo || {},
    socialLinks: supplier.socialLinks || {},
  };
};

const galleryImages = [
  {
    img: supplierImage1,
  },
  {
    img: supplierImage2,
  },
  {
    img: supplierImage3,
  },
  {
    img: supplierImage3,
  },
];

function SupplierDetails() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { id } = useParams();
  const {
    data: supplierData,
    isLoading,
    error,
  } = useGetYachtSingleSupplier(id);
  const [supplier, setSupplier] = useState(null);

  console.log(supplierData);

  useEffect(() => {
    if (supplierData) {
      setSupplier(normalizeSupplierData(supplierData));
    }
  }, [supplierData]);

  const handleMessage = () => {
    const targetUser = {
      id: supplier?.id,
      handle: supplier?.handle,
      first_name: supplier?.first_name,
      last_name: supplier?.last_name,
      avatar: supplier?.avatar,
    };

    navigateToMessages(navigate, user, targetUser, queryClient);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading supplier details</div>;
  }

  if (!supplier) {
    return <div>No supplier data available</div>;
  }

  return (
    <section className="">
      <h1 className="text-[32px] text-light font-medium font-Inter mb-4">
        Suppliers Details
      </h1>
      <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
        <div className="p-4 sm:p-5 pb-6 sm:pb-12 rounded border-[0.75px] border-light border-opacity-30 text-white">
          <div className="flex items-center gap-6">
            <div
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-primary font-medium text-sm sm:text-base cursor-pointer"
            >
              <img src={backIcon} alt="icon" />
              Back
            </div>
            <div className="flex items-center gap-2 text-light">
              <Link to="/dashboard/yacht/suppliers">Supplier</Link>
              <img src={breadcamIcon} alt="" className="w-4 h-4" />
              <Link to={`/dashboard/yacht/suppliers/supplier-details/${id}`}>
                Supplier Details
              </Link>
            </div>
          </div>

          <div className="flex sm:flex-row flex-col items-start justify-center gap-4 sm:gap-8 mt-1">
            <div className="w-24 sm:w-32 lg:w-40 h-24 sm:h-32 lg:h-40 rounded-full border-light border-4 overflow-hidden shrink-0">
              <img
                src={supplier?.avatar}
                alt={supplier?.business_name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-8 lg:gap-12">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-medium text-light mb-1">
                  {supplier?.business_name}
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
                {supplier?.role?.name}
              </p>
              {supplier?.location && (
                <div className="flex items-center gap-1 text-sm sm:text-base text-light opacity-80 leading-6 mb-4">
                  <BiMapPin />
                  {supplier.location}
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
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1 w-full sm:basis-[70%] p-4 sm:p-6 rounded border-[0.75px] border-light border-opacity-30">
            <div className="flex items-center justify-between pb-6">
              <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
                About {supplier.business_name}
              </h2>
              <h3 className="text-white text-sm sm:text-lg min-[800px]:text-xl font-medium">
                ${supplier?.price_per_hour}/h
              </h3>
            </div>
            <p className="text-sm sm:text-base font-normal text-[rgba(255,255,255,0.80)] font-poppins  leading-6">
              <p>{supplier?.profile?.bio ?? 'No bio available'}</p>
            </p>
          </div>
          <div className="flex-1 w-full sm:basis-[30%] p-4 sm:p-6 rounded border-[0.75px] border-light border-opacity-30 bg-[#071218]">
            <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium pb-8">
              Contact Information
            </h2>
            <div className="flex flex-col gap-2 sm:gap-4">
              <div className="flex items-center gap-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M14.1007 18.7501C13.6711 18.7488 13.2461 18.6617 12.8507 18.4939C7.74764 16.309 3.68271 12.2419 1.50069 7.13761C1.25398 6.56318 1.18524 5.92795 1.30334 5.31404C1.42144 4.70013 1.72097 4.13575 2.16319 3.69386L4.03819 1.81886C4.38976 1.46773 4.86632 1.27051 5.36319 1.27051C5.86007 1.27051 6.33663 1.46773 6.68819 1.81886L8.89444 4.02511C9.24557 4.37667 9.44279 4.85323 9.44279 5.35011C9.44279 5.84698 9.24557 6.32354 8.89444 6.67511L7.87569 7.70636C8.26979 8.70657 8.86545 9.615 9.62562 10.3752C10.3858 11.1354 11.2942 11.731 12.2944 12.1251L13.3444 11.0814C13.696 10.7302 14.1726 10.533 14.6694 10.533C15.1663 10.533 15.6429 10.7302 15.9944 11.0814L18.2007 13.2876C18.5518 13.6392 18.749 14.1157 18.749 14.6126C18.749 15.1095 18.5518 15.586 18.2007 15.9376L16.3257 17.8126C16.0355 18.1086 15.6894 18.344 15.3074 18.5049C14.9254 18.6659 14.5152 18.7492 14.1007 18.7501ZM5.38819 2.50011C5.30594 2.49963 5.2244 2.5154 5.14825 2.5465C5.0721 2.5776 5.00284 2.62343 4.94444 2.68136L3.06944 4.55636C2.80318 4.82142 2.62269 5.16036 2.55136 5.52923C2.48004 5.8981 2.52118 6.2799 2.66944 6.62511C4.71497 11.445 8.54427 15.2877 13.3569 17.3501C13.7022 17.4984 14.0839 17.5395 14.4528 17.4682C14.8217 17.3969 15.1606 17.2164 15.4257 16.9501L17.3007 15.0751C17.3593 15.017 17.4058 14.9479 17.4375 14.8717C17.4692 14.7956 17.4856 14.7139 17.4856 14.6314C17.4856 14.5489 17.4692 14.4672 17.4375 14.391C17.4058 14.3148 17.3593 14.2457 17.3007 14.1876L15.0882 11.9814C14.9711 11.865 14.8127 11.7996 14.6476 11.7996C14.4825 11.7996 14.324 11.865 14.2069 11.9814L12.8819 13.3064C12.8011 13.3856 12.7003 13.4414 12.5902 13.4679C12.4801 13.4943 12.3649 13.4903 12.2569 13.4564C10.9296 13.0139 9.7235 12.2685 8.73415 11.2792C7.74481 10.2898 6.99939 9.0837 6.55694 7.75636C6.523 7.64836 6.51903 7.53318 6.54544 7.4231C6.57186 7.31302 6.62768 7.21218 6.70694 7.13136L8.03194 5.80636C8.08987 5.74796 8.1357 5.6787 8.1668 5.60255C8.1979 5.5264 8.21367 5.44486 8.21319 5.36261C8.2125 5.19865 8.14741 5.04152 8.03194 4.92511L5.83194 2.68136C5.77354 2.62343 5.70428 2.5776 5.62813 2.5465C5.55199 2.5154 5.47045 2.49963 5.38819 2.50011Z"
                    fill="white"
                  />
                </svg>
                <p className="text-sm sm:test-base font-normal text-[rgba(255,255,255,0.80)] font-poppins  leading-5">
                  {supplier?.phone_number || 'N/A'}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M18.125 5.625V14.375C18.125 14.8723 17.9275 15.3492 17.5758 15.7008C17.2242 16.0525 16.7473 16.25 16.25 16.25H3.75C3.25272 16.25 2.77581 16.0525 2.42417 15.7008C2.07254 15.3492 1.875 14.8723 1.875 14.375V5.625M18.125 5.625C18.125 5.12772 17.9275 4.65081 17.5758 4.29917C17.2242 3.94754 16.7473 3.75 16.25 3.75H3.75C3.25272 3.75 2.77581 3.94754 2.42417 4.29917C2.07254 4.65081 1.875 5.12772 1.875 5.625M18.125 5.625V5.8275C18.125 6.14762 18.0431 6.46242 17.887 6.74191C17.7309 7.0214 17.5059 7.25628 17.2333 7.42417L10.9833 11.27C10.6877 11.4521 10.3472 11.5485 10 11.5485C9.65275 11.5485 9.31233 11.4521 9.01667 11.27L2.76667 7.425C2.4941 7.25711 2.26906 7.02224 2.11297 6.74275C1.95689 6.46325 1.87496 6.14845 1.875 5.82833V5.625"
                    stroke="white"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="text-sm sm:test-base font-normal text-[rgba(255,255,255,0.80)] font-poppins  leading-5">
                  {supplier.email}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M10 17.5C11.6625 17.4999 13.2779 16.9477 14.5925 15.93C15.9072 14.9124 16.8466 13.4869 17.2633 11.8775M10 17.5C8.33751 17.4999 6.72212 16.9477 5.40748 15.93C4.09284 14.9124 3.1534 13.4869 2.73667 11.8775M10 17.5C12.0708 17.5 13.75 14.1417 13.75 10C13.75 5.85833 12.0708 2.5 10 2.5M10 17.5C7.92917 17.5 6.25 14.1417 6.25 10C6.25 5.85833 7.92917 2.5 10 2.5M17.2633 11.8775C17.4175 11.2775 17.5 10.6483 17.5 10C17.5021 8.71009 17.1699 7.44166 16.5358 6.31833M17.2633 11.8775C15.041 13.1095 12.541 13.754 10 13.75C7.365 13.75 4.88917 13.0708 2.73667 11.8775M2.73667 11.8775C2.57896 11.2641 2.49944 10.6333 2.5 10C2.5 8.6625 2.85 7.40583 3.46417 6.31833M10 2.5C11.3302 2.49945 12.6366 2.8528 13.7852 3.5238C14.9337 4.19481 15.8831 5.15931 16.5358 6.31833M10 2.5C8.6698 2.49945 7.3634 2.8528 6.21484 3.5238C5.06628 4.19481 4.11692 5.15931 3.46417 6.31833M16.5358 6.31833C14.7214 7.88994 12.4004 8.75345 10 8.75C7.50167 8.75 5.21667 7.83333 3.46417 6.31833"
                    stroke="white"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="text-sm sm:test-base font-normal text-[rgba(255,255,255,0.80)] font-poppins  leading-5">
                  {' '}
                  {supplier.nationality || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* service section */}
        <div className="flex flex-col gap-2 sm:gap-4 xl:gap-6 p-4 sm:p-5 pb-4 sm:pb-8 lg:pb-12 rounded border-[0.75px] border-light border-opacity-30 text-white">
          <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
            Our Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 xl:gap-6">
            {supplier.services.length > 0 ? (
              <>
                {' '}
                {supplier.services.map((service, idx) => (
                  <ServiceCard key={idx} service={service} />
                ))}
              </>
            ) : (
              <p>N/A</p>
            )}
          </div>
        </div>
        {/* product section */}
        <div className="flex flex-col gap-4 sm:gap-6 p-4 sm:p-5 pb-4 sm:pb-8 lg:pb-12 rounded border-[0.75px] border-light border-opacity-30 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
              Our Products
            </h2>
            <Link
              to={`/dashboard/yacht/suppliers/supplier-details/all-products`}
            >
              <p className="text-white text-opacity-60 text-sm font-normal leading-5">
                View All
              </p>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4 xl:gap-6">
            {supplier?.products?.length > 0 ? (
              supplier.products
                .slice(0, 3)
                .map((product, idx) => (
                  <ProductCard key={idx} product={product} />
                ))
            ) : (
              <p>N/A</p>
            )}
          </div>
        </div>
        {/* gallery section */}
        <div className="flex flex-col gap-2 sm:gap-4 xl:gap-6 p-4 sm:p-5 pb-4 sm:pb-8 lg:pb-12 rounded border-[0.75px] border-light border-opacity-30 text-white">
          <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
            Our Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4 xl:gap-6">
            {/* {galleryImages.map((galleryImage, idx) => (
              <div key={idx} className="aspect-[333/393] rounded">
                <img src={galleryImage.img} className="w-full h-full" />
              </div>
            ))} */}

            {supplier.gallery?.length > 0 ? (
              supplier.gallery.map((item, idx) => (
                <div
                  key={idx}
                  className="aspect-[333/393] rounded overflow-hidden"
                >
                  <img
                    src={item.gallery_image}
                    alt={`Gallery ${idx + 1}`}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              ))
            ) : (
              <p className="text-white text-opacity-70">
                No gallery images available.
              </p>
            )}
          </div>
        </div>
        {/* review section */}
        {/* <div className="flex flex-col  gap-2 sm:gap-4 xl:gap-6 p-4 sm:p-5 pb-4 sm:pb-8 lg:pb-12 rounded border-[0.75px] border-light border-opacity-30 text-white">
          <h2 className="text-lg sm:text-xl font-medium text-light">
            Reviews & Ratings
          </h2>
          <div className="flex sm:flex-row flex-col gap-3">
            <div
              key={supplier?.reviews?.id}
              className="border-[0.75px] border-light rounded-lg border-opacity-30 p-6"
            >
              <div className="flex items-center gap-4 mb-2">
                <img
                  src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80"
                  alt={supplier?.reviews?.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-medium text-light text-base sm:text-lg mb-1">
                    Ronald Richards
                  </h3>
                  <p className="text-xs sm:text-sm text-light opacity-80">
                    Yacht Owners
                  </p>
                </div>
                <span className="text-light text-xs sm:text-sm opacity-80 ml-auto">
                  Apr 03, 2024
                </span>
              </div>
              <p className="text-xs sm:text-base text-light opacity-80 leading-6 py-4">
                They provide eco-friendly cleaning that is both effective and
                safe for the environment. My yacht's hull always looks like new
                after their team completes the job.
              </p>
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
            <div
              key={supplier?.reviews?.id}
              className="border-[0.75px] border-light rounded-lg border-opacity-30 p-6"
            >
              <div className="flex items-center gap-4 mb-2">
                <img
                  src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80"
                  alt={supplier?.reviews?.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-medium text-light text-base sm:text-lg mb-1">
                    Ronald Richards
                  </h3>
                  <p className="text-xs sm:text-sm text-light opacity-80">
                    Yacht Owners
                  </p>
                </div>
                <span className="text-light text-xs sm:text-sm opacity-80 ml-auto">
                  Apr 03, 2024
                </span>
              </div>
              <p className="text-xs sm:text-base text-light opacity-80 leading-6 py-4">
                They provide eco-friendly cleaning that is both effective and
                safe for the environment. My yacht’s hull always looks like new
                after their team completes the job.
              </p>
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
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default SupplierDetails;
