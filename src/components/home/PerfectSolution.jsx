import React from 'react';
import crewImg from '../../assets/solution-crew.svg';
import globImg from '../../assets/solution-glob.svg';
import suppliersImg from '../../assets/solution-suppliers.svg';
import yachtsImg from '../../assets/solution-yachts.svg';

const PerfectSolution = () => {
  return (
    <section className="section-gap">
      <div className="container overflow-hidden">
        <h2
          className="max-w-[594px] w-full mx-auto section-title"
          data-aos="zoom-out"
        >
          <span className="highlight text-shadow-custom">
            Tailored Solutions
          </span>{' '}
          Designed Specifically with You in Mind.
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
          <div
            className="flex flex-col items-center gap-6 px-8 py-10 rounded-[10px] bg-[#0a1318]"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            <img
              className="h-[70%] lg:w-auto md:w-[50%] w-[45%]"
              src={yachtsImg}
              alt="yacht icon"
            />
            <p className="lg:text-2xl md:text-xl text-lg text-light font-semibold font-Inter leading-6 text-center">
              Yachts
            </p>
          </div>
          <div
            className="flex flex-col items-center gap-6 px-8 py-10 rounded-[10px] bg-[#0a1318]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <img
              className="h-[70%] lg:w-auto md:w-[50%] w-[45%]"
              src={suppliersImg}
              alt="yacht icon"
            />
            <p className="lg:text-2xl md:text-xl text-lg text-light font-semibold font-Inter leading-6 text-center">
              Suppliers
            </p>
          </div>
          <div
            className="flex flex-col items-center gap-6 px-8 py-10 rounded-[10px] bg-[#0a1318]"
            data-aos="fade-up"
            data-aos-delay="350"
          >
            <img
              className="h-[70%] lg:w-auto md:w-[50%] w-[45%]"
              src={crewImg}
              alt="yacht icon"
            />
            <p className="lg:text-2xl md:text-xl text-lg text-light font-semibold font-Inter leading-6 text-center">
              Crew
            </p>
          </div>
          <div
            className="flex flex-col items-center gap-6 px-8 py-10 rounded-[10px] bg-[#0a1318]"
            data-aos="fade-up"
            data-aos-delay="450"
          >
            <img
              className="h-[70%] lg:w-auto md:w-[50%] w-[45%]"
              src={globImg}
              alt="yacht icon"
            />
            <p className="lg:text-2xl md:text-xl text-lg text-light font-semibold font-Inter leading-6 text-center">
              Freelancers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerfectSolution;
