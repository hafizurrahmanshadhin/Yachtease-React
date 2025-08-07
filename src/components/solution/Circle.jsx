import React from 'react';

import img from '../../assets/choose.svg';
import img2 from '../../assets/choose2.svg';
import img3 from '../../assets/choose3.svg';

const Circle = () => {
  return (
    <div className="flex items-center justify-center mt-6 md:mt-10 lg:mt-16 xl:mt-20 relative lg:static  overflow-hidden">
      <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] xl:w-[669px] xl:h-[669px] flex items-center justify-center bg-gradient-to-b from-[#F9FD9E] to-[#141414] rounded-full mt-24 sm:mt-0 mb-10 md:mb-0 lg:mb-32">
        <div className="w-[230px] h-[230px] md:w-[330px] md:h-[330px] lg:w-[430px] lg:h-[430px] xl:w-[599px] xl:h-[599px] bg-dark rounded-full lg:relative">
          <div className="w-full grid sm:grid-cols-2 gap-3 sm:gap-5 absolute top-10 left-0 lg:static">
            <div
              className="mx-auto lg:mx-0 border border-[#F9FD9E] rounded-[10px] bg-[#ffffff0f] p-4 md:p-5 lg:p-6 backdrop-blur-sm max-w-[428px] flex items-center flex-col lg:absolute lg:-right-[60%] xl:-right-[20%] xl:top-[10%]"
              data-aos="zoom-out"
            >
              <div className="max-w-[40px] md:max-w-[60px] lg:max-w-[80px] w-full">
                <img src={img} alt="icon" />
              </div>
              <p className="text-base md:text-lg lg:text-xl text-light leading-5 md:leading-6 lg:leading-7 font-Inter text-center">
                Trusted Professionals: Work with verified and rated crew members
                and suppliers.
              </p>
            </div>
            <div
              className="mx-auto lg:mx-0 border border-[#F9FD9E] rounded-[10px] bg-[#ffffff0f] p-4 md:p-5 lg:p-6 backdrop-blur-sm max-w-[428px] flex items-center flex-col lg:absolute lg:-left-[60%] lg:top-[30%] xl:-left-[35%] xl:top-[30%]"
              data-aos="zoom-out"
            >
              <div className="max-w-[40px] md:max-w-[60px] lg:max-w-[80px] w-full">
                <img src={img2} alt="icon" />
              </div>
              <p className="text-base md:text-lg lg:text-xl text-light leading-5 md:leading-6 lg:leading-7 font-Inter text-center">
                24/7 Access: Manage your yachting needs anytime, anywhere.
              </p>
            </div>
            <div
              className="mx-auto lg:mx-0 border border-[#F9FD9E] rounded-[10px] bg-[#ffffff0f] p-4 md:p-5 lg:p-6 backdrop-blur-sm max-w-[428px] flex items-center flex-col lg:absolute lg:right-0 lg:top-[90%] xl:right-[20%] xl:top-[85%]"
              data-aos="zoom-out"
            >
              <div className="max-w-[40px] md:max-w-[60px] lg:max-w-[80px] w-full">
                <img src={img3} alt="icon" />
              </div>
              <p className="text-base md:text-lg lg:text-xl text-light leading-5 md:leading-6 lg:leading-7 font-Inter text-center">
                Save time with everything in one place and streamline with
                effortless contact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Circle;
