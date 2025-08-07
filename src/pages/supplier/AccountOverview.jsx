import AddGalleryModal from '@/components/supplier-dashboard/AddGalleryModal';
import AddServiceModal from '@/components/supplier-dashboard/AddServiceModal';
import GalleryCard from '@/components/supplier-dashboard/GalleryCard';
import GalleryCardSkeleton from '@/components/supplier-dashboard/GalleryCardSkeleton';
import ServiceCardSkeleton from '@/components/supplier-dashboard/ServiceCardSkeleton';
import { useAuth } from '@/hook/auth.hook';
import { useGetMySubscriptions } from '@/hook/payment.hook';
import { useGetGallery } from '@/hook/supplier-gallery.hook';
import { useGetServices } from '@/hook/supplier-service.hook';
import language from '../../assets/language.svg';
import location from '../../assets/location.svg';
import message from '../../assets/message.svg';
import phone from '../../assets/phone.svg';
import avatar from '../../assets/profile.svg';
import ServiceCard from '../../components/supplier-dashboard/ServiceCard';
import SupplierDetailsUpdate from '../../components/supplier-dashboard/supplier-details-update';
import SupplierProfileUpdate from '../../components/supplier-dashboard/supplier-profile-update';

function AccountOverview() {
  const { user } = useAuth();
  const { data: services, isLoading: isServicesLoading } = useGetServices();
  const { data: galleryImages, isLoading: isGalleryLoading } = useGetGallery();
  const { data: mySubscription, isLoading: isMySubscriptionLoading } =
    useGetMySubscriptions();

  return (
    <>
      <div className="flex flex-col gap-7">
        <div className="w-full h-max text-light grid grid-cols-1 xl:grid-cols-[28%_68%] justify-center border-box gap-0 md:gap-6">
          <div className="h-max flex flex-col gap-6 bg-[#071218] p-6 rounded-[4px]  shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold leading-6">Your Profile</h2>
              <SupplierProfileUpdate />
            </div>
            <div className="flex flex-col items-center gap-2">
              <img
                src={user?.avatar || avatar}
                alt=""
                className="w-20 h-20 shrink-0 rounded-full"
              />
              <h2 className="text-base font-semibold leading-6 capitalize">
                {user?.first_name
                  ? `${user?.first_name} ${user?.last_name}`
                  : 'Not specified'}
              </h2>
              {isMySubscriptionLoading ? (
                <div className="animate-pulse">
                  <div className="h-4 w-24 bg-gray-700 rounded"></div>
                </div>
              ) : user?.isSubscribed ? (
                <p className="text-xs font-normal leading-4">
                  {mySubscription?.plan_feature?.plan?.slug === 'monthly'
                    ? 'Monthly Member'
                    : mySubscription?.plan_feature?.plan?.slug === 'yearly'
                    ? 'Yearly Member'
                    : 'Lifetime Member'}
                </p>
              ) : (
                <p className="text-xs font-normal leading-4">Not a member</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 sm:gap-4">
                <img src={location} alt="icon" />
                <p className="text-light text-opacity-90 text-sm leading-5">
                  {user?.location || 'Not specified'}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4">
                <img src={phone} alt="icon" />
                <p className="text-light text-opacity-90 text-sm leading-5">
                  {user?.phone_number || 'Not specified'}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4">
                <img src={message} alt="icon" />
                <p className="text-light text-opacity-90 text-sm leading-5">
                  {user?.email || 'Not specified'}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4">
                <img src={language} alt="icon" />
                <p className="text-light text-opacity-90 text-sm leading-5">
                  {user?.languages?.length
                    ? user.languages?.map?.((lang) => lang?.name)?.join?.(', ')
                    : 'Not specified'}
                </p>
              </div>
            </div>
          </div>

          <div className="h-max flex flex-col gap-4 bg-[#071218] p-4 sm:p-6 rounded-[4px] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
            <div className="flex justify-between items-start">
              <div className="flex flex-col gap-4">
                <h2 className="text-lg sm:text-xl font-semibold leading-6 capitalize">
                  About {user?.business_name}
                </h2>
                {user?.price_per_hour && (
                  <h2 className="text-base sm:text-lg font-semibold leading-6">
                    ${Number(user?.price_per_hour).toFixed(2)}/h
                  </h2>
                )}
              </div>
              <SupplierDetailsUpdate />
            </div>
            <div className="w-full">
              <p className="text-sm sm:text-base leading-6 opacity-80 text-light">
                {user?.profile?.bio}
              </p>
            </div>
          </div>
        </div>
        {/* service section */}
        <div className="flex flex-col gap-2 sm:gap-4 xl:gap-6 p-4 lg:p-6 xl:p-8 pb-4 sm:pb-8 lg:pb-12 rounded shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)] w-full xl:w-[98%] mx-auto mb-2">
          <div className="flex items-center justify-between">
            <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
              Our Services
            </h2>
            <AddServiceModal />
          </div>
          {isServicesLoading ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 xl:gap-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <ServiceCardSkeleton key={index} />
              ))}
            </div>
          ) : services && services.length > 0 ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 xl:gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mb-4">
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
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">
                No Services Added
              </h3>
              <p className="text-gray-400 text-sm max-w-md">
                You haven't added any services yet. Click the "Add Service"
                button above to get started.
              </p>
            </div>
          )}
        </div>

        {/* gallery section */}
        <div className="flex flex-col gap-2 sm:gap-4 xl:gap-6 p-4 lg:p-6 xl:p-8 pb-4 sm:pb-8 lg:pb-12 rounded shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)] w-full xl:w-[98%] mx-auto mb-2">
          <div className="flex items-center justify-between">
            <h2 className="text-white text-lg sm:text-xl min-[800px]:text-2xl font-medium">
              Our Gallery
            </h2>
            <AddGalleryModal />
          </div>
          {isGalleryLoading ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 xl:gap-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <GalleryCardSkeleton key={index} />
              ))}
            </div>
          ) : galleryImages && galleryImages.length > 0 ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 xl:gap-6">
              {galleryImages.map((gallery) => (
                <GalleryCard key={gallery.id} gallery={gallery} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mb-4">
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
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">
                No Gallery Images Added
              </h3>
              <p className="text-gray-400 text-sm max-w-md">
                You haven't added any gallery images yet. Click the "Add
                Gallery" button above to showcase your work.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default AccountOverview;
