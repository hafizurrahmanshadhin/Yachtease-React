import { useAuth } from '@/hook/auth.hook';
import { Link } from 'react-router';
import bannerImg from '../../assets/solution-banner.png';

const SolutionBanner = () => {
  const { user } = useAuth();

  return (
    <section>
      <div className="container overflow-hidden">
        <div className="flex flex-col-reverse justify-center sm:flex-row sm:items-center sm:justify-between gap-5 pb-2 sm:pb-6 md:pb-10 lg:pb-14 xl:pb-20 pt-0 md:pt-6">
          <div>
            <h1
              className="max-w-[400px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[932px] w-full mb-6 sm:mb-8 md:mb-10 lg:mb-14 text-[36px] md:text-[48px] lg:text-[60px] xl:text-[80px] 2xl:text-[96px] text-light font-bold leading-[120%]"
              data-aos="fade-right"
            >
              Solutions{' '}
              <span className="highlight text-shadow-custom">Tailored</span> for
              the{' '}
              <span className="highlight text-shadow-custom">
                Yachting Industry
              </span>
            </h1>
            <p
              className="max-w-full sm:max-w-[540px] md:max-w-[640px] lg:max-w-[710px] w-full mb-6 sm:mb-8 md:mb-9 lg:mb-9 text-[#F2F3F3] text-base sm:text-lg md:text-xl lg:text-2xl leading-[24px] sm:leading-[26px] md:leading-[28px] lg:leading-[30px]"
              data-aos="fade-right"
            >
              The ultimate all-in-one digital solution designed to streamline
              and revolutionise the yachting industry. From seamless operations
              to effortless integration, we provide a centralised platform that
              connects all stakeholders
            </p>

            <Link
              to={user ? '/dashboard' : '/auth/register'}
              className="btn btn-primary flex items-center justify-center gap-1 w-fit sm:text-lg md:text-xl lg:text-2xl"
              data-aos="fade-right"
            >
              {user ? 'Dashboard' : 'Register'}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 34 34"
                fill="none"
              >
                <g clip-path="url(#clip0_570_1934)">
                  <path
                    d="M25.8139 9.23898L25.8127 9.2388L18.9494 8.42814C18.4352 8.36741 17.9691 8.73495 17.9083 9.24921C17.8476 9.7634 18.2151 10.2295 18.7293 10.2902L23.3373 10.8345L7.71867 23.0921C7.31135 23.4118 7.2403 24.0011 7.55996 24.4084C7.87963 24.8157 8.46894 24.8868 8.87626 24.5671L24.4949 12.3095L23.9283 16.9147C23.8651 17.4286 24.2305 17.8964 24.7444 17.9596C25.2584 18.0228 25.7262 17.6574 25.7894 17.1436L26.6332 10.2842L26.6333 10.283C26.6959 9.76805 26.3273 9.30032 25.8139 9.23898Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_570_1934">
                    <rect
                      width="24"
                      height="24"
                      fill="white"
                      transform="translate(0.151367 14.9685) rotate(-38.1252)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </Link>
          </div>

          <div
            className="max-w-[250px] md:max-w-[300px] lg:max-w-[376px] w-full mt-0 md:mt-8 sm:mt-0"
            data-aos="fade-left"
          >
            <img
              className="w-full h-full object-cover"
              src={bannerImg}
              alt="image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionBanner;
