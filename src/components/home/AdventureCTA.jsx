import { useAuth } from '@/hook/auth.hook';
import { Link } from 'react-router';
import bgLight from '../../assets/bg-light-center.png';

const AdventureCTA = ({ title, para }) => {
  const { user } = useAuth();

  if (user) return null;

  return (
    <section className="section-gap overflow-hidden">
      <div className="container">
        <div
          className="rounded-[14px] sm:rounded-[20px] md:rounded-[24px] lg:rounded-[28px] xl:rounded-[32px] border border-[#ffffff14] bg-top bg-no-repeat px-5 py-10 sm:py-16 md:py-20 lg:py-28 xl:py-36 2xl:py-[148px]"
          style={{ backgroundImage: `url(${bgLight})` }}
        >
          <div
            className={`${
              title
                ? 'max-w-[400px] sm:max-w-[600px] md:max-w-[800px] lg:max-w-[1000] xl:max-w-[1111px]'
                : 'max-w-[400px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] xl:max-w-[875px]'
            } w-full mx-auto flex flex-col gap-[60px]`}
          >
            <h2
              className="text-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[76px] font-bold text-center leading-[120%]"
              data-aos="fade-up"
            >
              {title ? title : 'Embark on your luxury adventure today!'}
            </h2>
            <p
              className={`${
                para
                  ? 'text-xs sm:text-sm text-center text-light font-medium'
                  : ''
              }`}
              data-aos="fade-up"
            >
              {para}
            </p>
            <Link
              to="/auth/register"
              className="btn btn-primary w-fit mx-auto text-lg md:text-xl lg:text-2xl text-[#1E1E1E] "
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdventureCTA;
