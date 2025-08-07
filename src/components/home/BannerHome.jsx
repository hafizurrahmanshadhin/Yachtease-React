import bannerImg from '@/assets/banner.png';
import hundredCrewImg from '@/assets/hundred-crew.svg';
import hundredFreelancersImg from '@/assets/hundred-freelancers.svg';
import hundredSuppliersImg from '@/assets/hundred-suppliers.svg';
import hundredYachtsImg from '@/assets/hundred-yachts.svg';
import { useGetUserList } from '@/hook/cms.hook';

const BannerHome = () => {
  const { data: users } = useGetUserList();

  return (
    <div
      className="relative bg-cover bg-center text-white pt-16 sm:pt-24 md:pt-32 lg:pt-[172px]"
      style={{ backgroundImage: `url('${bannerImg}')` }}
    >
      <div className="container overflow-hidden">
        <div className="xl:space-y-[250px] lg:space-y-[200px] md:space-y-[150px] sm:space-y-[100px] space-y-[70px] py-[65px]">
          <h1
            data-aos="fade-right"
            className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] text-light font-bold leading-[120%] max-w-[932px] w-full"
          >
            Find Your Next{' '}
            <span className="text-secondaryDark bg-primary rounded-[10px] px-2 text-shadow-custom">
              Yachting
            </span>{' '}
            <span className="text-secondaryDark bg-primary rounded-[10px] px-2 text-shadow-custom">
              Opportunity
            </span>{' '}
            with Ease
          </h1>

          <div className="flex md:flex-row items-center justify-between gap-x-5 gap-y-10 sm:gap-y-12 md:gap-y-16 flex-col">
            <div
              data-aos="zoom-in"
              className="basis-2/5 grid grid-cols-2 gap-x-[30px] gap-y-5"
            >
              <div className="flex flex-col items-center gap-5">
                <img
                  className="w-6 flex-shrink-0"
                  src={hundredYachtsImg}
                  alt="yacht icon"
                />

                <p className="text-lg font-bold leading-[18px] text-light">
                  <span>{users?.yachts || 0}</span> Yachts
                </p>
              </div>
              <div className="flex flex-col items-center gap-5">
                <img
                  className="w-6 flex-shrink-0"
                  src={hundredSuppliersImg}
                  alt="yacht icon"
                />

                <p className="text-lg font-bold leading-[18px] text-light">
                  <span>{users?.suppliers || 0}</span> Suppliers
                </p>
              </div>
              <div className="flex flex-col items-center gap-5">
                <img
                  className="w-6 flex-shrink-0"
                  src={hundredCrewImg}
                  alt="yacht icon"
                />

                <p className="text-lg font-bold leading-[18px] text-light">
                  <span>{users?.crews || 0}</span> Crews
                </p>
              </div>
              <div className="flex flex-col items-center gap-5">
                <img
                  className="w-6 flex-shrink-0"
                  src={hundredFreelancersImg}
                  alt="yacht icon"
                />

                <p className="text-lg font-bold leading-[18px] text-light">
                  <span>{users?.freelancers || 0}</span> Freelancers
                </p>
              </div>
            </div>
            <p
              data-aos="fade-left"
              className="basis-3/5 lg:max-w-[550px] md:w-full w-[80%] md:text-left text-center md:mx-0 mx-auto lg:text-2xl md:text-xl sm:text-lg text-base md:leading-[30px] leading-[25px] text-[#f2f3f3]"
            >
              Streamline your yacht operations with our comprehensive platform.
              Connect with qualified crew, trusted suppliers and skilled
              freelancers. Simplifying communication and management, all in one
              place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerHome;
