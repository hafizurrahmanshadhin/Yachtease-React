import React from 'react';
import lineImg from '../../assets/steps-line.svg';

const Steps = () => {
  return (
    <section className="section-gap">
      <div className="container">
        <h2
          className="section-title max-w-[400px] md:max-w-[584px] w-full mx-auto"
          data-aos="zoom-out"
        >
          Simple Steps to Streamline Your{' '}
          <span className="highlight text-shadow-custom">Yachting Needs</span>
        </h2>

        <div className="mt-6 md:mt-10 lg:mt-16 xl:mt-20">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-5 2xl:gap-7">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center flex-1 font-Inter">
              <div className="relative">
                <div
                  className="bg-primary text-dark w-10 sm:w-14 md:w-16 lg:w-[100px] h-10 sm:h-14 md:h-16 lg:h-[100px] flex items-center justify-center rounded-full font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[64px] mb-6"
                  data-aos="fade-up"
                >
                  1
                </div>
                {/* Line and Arrow */}
                <div className="md:w-[180px] lg:w-[200px] xl:w-[300px] 2xl:w-[400px] absolute left-[70px] lg:left-[102px] top-7 lg:top-10">
                  <img className="w-full" src={lineImg} alt="svg" />
                </div>
              </div>

              <h3
                className="text-light text-lg md:text-xl lg:text-2xl font-semibold mb-3 md:mb-5 leading-6 text-center"
                data-aos="fade-up"
              >
                Create Your Account
              </h3>
              <p
                className="text-center text-[#F2F3F3] text-base lg:text-lg font-light leading-6 max-w-[428px] w-full"
                data-aos="fade-up"
              >
                Sign up today and choose your role on our platform. Crew,
                yachts, suppliers, or freelancers. Setting up your account is
                fast and seamless.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center flex-1 font-Inter">
              <div className="relative">
                <div
                  className="bg-primary text-dark w-10 sm:w-14 md:w-16 lg:w-[100px] h-10 sm:h-14 md:h-16 lg:h-[100px] flex items-center justify-center rounded-full font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[64px] mb-6"
                  data-aos="fade-up"
                >
                  2
                </div>
                {/* Line and Arrow */}
                <div className="md:w-[180px] lg:w-[200px] xl:w-[300px] 2xl:w-[400px] absolute left-[70px] lg:left-[102px] top-7 lg:top-10">
                  <img className="w-full" src={lineImg} alt="svg" />
                </div>
              </div>
              <h3
                className="text-light text-lg md:text-xl lg:text-2xl font-semibold mb-3 md:mb-5 leading-6 text-center"
                data-aos="fade-up"
              >
                Find the Perfect Match
              </h3>
              <p
                className="text-center text-[#F2F3F3] text-base lg:text-lg font-light leading-6 max-w-[448px] w-full"
                data-aos="fade-up"
              >
                Post a job or service listing to connect with crew, suppliers,
                or freelancers, or use our advanced search to discover the
                perfect match. Suppliers, showcase your products and services on
                your profile.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center flex-1 font-Inter">
              <div
                className="bg-primary text-dark w-10 sm:w-14 md:w-16 lg:w-[100px] h-10 sm:h-14 md:h-16 lg:h-[100px] flex items-center justify-center rounded-full font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[64px] mb-6"
                data-aos="fade-up"
              >
                3
              </div>
              <h3
                className="text-light text-lg md:text-xl lg:text-2xl font-semibold mb-3 md:mb-5 leading-6 text-center"
                data-aos="fade-up"
              >
                Start Working Together
              </h3>
              <p
                className="text-center text-[#F2F3F3] text-base lg:text-lg font-light leading-6 max-w-[428px] w-full"
                data-aos="fade-up"
              >
                Once you've found the right match, communicate directly with the
                other party through our platform. Discuss details, finalise, and
                begin collaborating.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
