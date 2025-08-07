import React, { useEffect, useRef, useState } from 'react';
import accessIcon from '../../assets/access.svg';
import candidateIcon from '../../assets/candidate-matching.svg';
import TrustedIcon from '../../assets/industry-trusted.svg';
import JobIcon from '../../assets/post-job.svg';
import yachImg from '../../assets/yacht2.png';

const YachtFeatures = () => {
  const [showCards, setShowCards] = useState([false, false, false, false]);
  const pathRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const handleScroll = () => {
      const customOffset = 400; // handle animation starts
      pathRefs.forEach((pathRef, index) => {
        const path = pathRef.current;
        if (path) {
          const length = path.getTotalLength();

          // Get the position of the SVG path relative to the viewport
          const rect = path.getBoundingClientRect();
          const scrollPercentage = Math.min(
            Math.max(1 - (rect.top - customOffset) / window.innerHeight, 0),
            1
          );

          // Update strokeDashoffset based on scroll percentage
          path.style.strokeDasharray = length;
          path.style.strokeDashoffset = length * (1 - scrollPercentage);

          // Show card if the scroll progress exceeds 80%
          if (scrollPercentage > 0.9) {
            setShowCards((prev) => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
          } else {
            setShowCards((prev) => {
              const newState = [...prev];
              newState[index] = false;
              return newState;
            });
          }
        }
      });
    };

    // Initialize scroll listener
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on mount for initial positioning

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="section-gap">
      <div className="container overflow-hidden">
        <div>
          <h2
            className="section-title max-w-[377px] w-full mx-auto"
            data-aos="zoom-out"
          >
            Finding <span className="highlight text-shadow-custom">Yacht </span>
            <span className="highlight text-shadow-custom"> Crew,</span>{' '}
            Simplified
          </h2>

          <p
            className="md:text-xl text-lg leading-[25px] text-light mt-[30px] max-w-[731px] w-full mx-auto text-center"
            data-aos="fade-up"
          >
            Simplify your yacht crew recruitment with Yachtease. Post a job in
            minutes. Access a pool of talented and specialized crew members. Our
            crewing system ensures you find the right candidates for the job,
            saving you time and effort.
          </p>
        </div>

        <div className="flex xl:flex-row flex-col items-center justify-between mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
          <div className="2xl:space-y-[380px] xl:space-y-[300px] space-y-[0] xl:inline grid md:grid-cols-2 grid-cols-1 gap-[20px] flex-1">
            {/* Card 2 */}
            <div className="max-w-[570px] w-full h-full mr-auto relative flex flex-col">
              <div className="xl:flex hidden items-end flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="542"
                  height="161"
                  viewBox="0 0 542 161"
                  fill="none"
                >
                  <path
                    ref={pathRefs[1]}
                    d="M0.5 1H408.391C419.436 1 428.391 9.95431 428.391 21V140C428.391 151.046 437.345 160 448.391 160H541.5"
                    stroke="#ffffff33"
                  />
                </svg>
                <span className="relative flex items-center justify-center h-6 w-6 flex-shrink-0 -mb-3 -ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-15"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                </span>
              </div>
              <div
                className={`px-8 pt-5 pb-11 rounded-[10px] border border-[#ffffff1a] bg-[#ffffff05] max-w-[421px] w-full h-[276px] xl:absolute static xl:top-2.5 top-unset xl:left-0 left-unset 
          transition-opacity duration-500 ${
            showCards[1] ? 'opacity-100' : 'opacity-0'
          } flex-1`}
              >
                <img src={TrustedIcon} alt="icon" />
                <h3 className="font-Inter text-lg font-semibold leading-6 text-light mt-5 mb-2.5">
                  Industry Trusted
                </h3>
                <p className="text-base font-Inter font-light leading-6 text-secondary">
                  Built by seasoned yachting professionals, Yachtease
                  understands the industry's unique needs. Our platform is
                  designed with your challenges in mind, offering solutions you
                  can trust.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="max-w-[570px] w-full h-full mr-auto relative flex flex-col">
              <div className="relative h-full flex-1">
                <div
                  className={`px-8 pt-5 pb-11 rounded-[10px] border border-[#ffffff1a] bg-[#ffffff05] max-w-[421px] w-full h-[276px] xl:absolute static xl:bottom-2.5 bottom-unset xl:left-0 left-unset 
      transition-opacity duration-500 ${
        showCards[3] ? 'opacity-100' : 'opacity-0'
      } flex-1`}
                >
                  <img src={JobIcon} alt="icon" />
                  <h3 className="font-Inter text-lg font-semibold leading-6 text-light mt-5 mb-2.5">
                    30 day Free Trial
                  </h3>
                  <p className="text-base font-Inter font-light leading-6 text-secondary">
                    Setup a profile for free to see how the platform works. No
                    obligations. It takes less than 5 minutes. Go on, give it a
                    go!
                  </p>
                </div>

                <div className="xl:flex hidden items-start justify-start flex-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="542"
                    height="161"
                    viewBox="0 0 548 161"
                    fill="none"
                  >
                    <path
                      ref={pathRefs[3]}
                      d="M0.5 160H412.136C423.182 160 432.136 151.046 432.136 140V21C432.136 9.9543 441.09 0.999994 452.136 0.999994H547.5"
                      stroke="white"
                      strokeOpacity="0.2"
                    />
                  </svg>
                  <span className="relative flex items-center justify-center h-6 w-6 flex-shrink-0 -mt-3 -ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-15"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="max-w-[590px] w-full md:my-0 my-[60px] min-[1556px]:h-full xl:h-[18rem] h-full"
            data-aos="fade-up"
          >
            <img
              className="xl:w-full w-[70%] xl:mx-0 mx-auto h-full object-cover xl:pr-0 md:pr-[0.7rem]"
              src={yachImg}
              alt="yacht image"
            />
          </div>

          <div className="2xl:space-y-[380px] xl:space-y-[300px] space-y-[0] xl:inline grid md:grid-cols-2 grid-cols-1 gap-[20px] flex-1">
            {/* Card 1 */}
            <div className="max-w-[570px] w-full h-full ml-auto relative flex flex-col">
              <div className="xl:flex hidden flex-row-reverse items-end flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="542"
                  height="161"
                  viewBox="0 0 542 161"
                  fill="none"
                >
                  <path
                    ref={pathRefs[0]}
                    d="M541.5 1H133.609C122.564 1 113.609 9.95431 113.609 21V140C113.609 151.046 104.655 160 93.6094 160H0.500012"
                    stroke="#ffffff33"
                  />
                </svg>
                <span className="relative flex items-center justify-center h-6 w-6 flex-shrink-0 -mb-3 -mr-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-15"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                </span>
              </div>
              <div
                className={`px-8 pt-5 pb-11 rounded-[10px] border border-[#ffffff1a] bg-[#ffffff05] max-w-[421px] w-full h-[276px] xl:absolute static xl:top-2.5 top-unset xl:right-0 right-unset 
          transition-opacity duration-500 ${
            showCards[0] ? 'opacity-100' : 'opacity-0'
          } flex-1`}
              >
                <img src={candidateIcon} alt="icon" />
                <h3 className="font-Inter text-lg font-semibold leading-6 text-light mt-5 mb-2.5">
                  Candidate Matching
                </h3>
                <p className="text-base font-Inter font-light leading-6 text-secondary">
                  Smart hiring starts with our intelligent matching algorithm.
                  It analyses candidates and ranks them by suitability, taking
                  the stress out of building your dream team.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="max-w-[570px] w-full h-full ml-auto relative flex flex-col">
              <div className="relative flex-1">
                <div
                  className={`px-8 pt-5 pb-11 rounded-[10px] border border-[#ffffff1a] bg-[#ffffff05] max-w-[421px] w-full h-[276px] xl:absolute static xl:bottom-2.5 bottom-unset xl:right-0 right-unset 
            transition-opacity duration-500 ${
              showCards[2] ? 'opacity-100' : 'opacity-0'
            } flex-1`}
                >
                  <img src={accessIcon} alt="icon" />
                  <h3 className="font-Inter text-lg font-semibold leading-6 text-light mt-5 mb-2.5">
                    Access 24/7
                  </h3>
                  <p className="text-base font-Inter font-light leading-6 text-secondary">
                    Yachtease gives you 24/7 unlimited access to candidates,
                    whenever, wherever. 365 days a year. Making the hiring
                    process more accessible than ever.
                  </p>
                </div>

                <div className="xl:flex hidden items-start justify-end flex-1">
                  <span className="relative flex items-center justify-center h-6 w-6 flex-shrink-0 -mt-3 -mr-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-15"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="542"
                    height="161"
                    viewBox="0 0 548 161"
                    fill="none"
                  >
                    <path
                      ref={pathRefs[2]}
                      d="M547.5 160H134.864C123.818 160 114.864 151.046 114.864 140V21C114.864 9.9543 105.91 0.999994 94.8639 0.999994H0.499985"
                      stroke="white"
                      strokeOpacity="0.2"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YachtFeatures;
