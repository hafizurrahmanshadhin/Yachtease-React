import React from 'react';
import dashboardImg from '../../assets/operations.png';

const YachtOperations = () => {
  return (
    <section className="section-gap">
      <div className="container">
        <div className="overflow-hidden">
          <div>
            <h2
              className="section-title max-w-[456px] w-full mx-auto mb-[30px]"
              data-aos="zoom-out"
            >
              Your{' '}
              <span className="highlight text-shadow-custom">
                Yacht Operations,
              </span>{' '}
              Made Easy
            </h2>

            <p
              className="text-center md:text-xl text-lg md:leading-9 leading-[25px] text-light max-w-[838px] w-full mx-auto"
              data-aos="fade-up"
            >
              Yachtease molds itself to your world, offering a bespoke dashboard
              to effortlessly manage your yacht operations, and secure the
              perfect crew, full-time or freelance. Forge seamless connections
              with hires and top-tier suppliers. Access Yachtease whenever,
              wherever and on any device you choose.
            </p>
          </div>

          <div
            className="mt-[30px] max-w-[1047px] w-full mx-auto"
            data-aos="zoom-out"
          >
            <img
              className="w-full h-full object-cover"
              src={dashboardImg}
              alt="dashboard image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default YachtOperations;
