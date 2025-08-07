import React from 'react';
import icon from '../../assets/crew-opportunities.svg';
import icon4 from '../../assets/freelancer.svg';
import icon2 from '../../assets/stuffing.svg';
import icon3 from '../../assets/supplier.svg';

const Services = () => {
  const servicesData = [
    {
      icon: icon,
      title: 'Crew Opportunities',
      desc: 'Explore hundreds of job listings from trusted employers worldwide. Build your professional profile, get noticed, and land your dream job in the yachting industry.',
    },
    {
      icon: icon2,
      title: 'Yacht Staffing Solutions',
      desc: 'Simplify your yacht’s crewing & supply needs. With access to crew members, suppliers, and freelancers worldwide.',
    },
    {
      icon: icon3,
      title: 'Supplier Partnerships',
      desc: 'Connect with yacht owners and managers actively seeking products and services. Showcase your expertise and expand your client base.',
    },
    {
      icon: icon4,
      title: 'Freelancer Opportunities',
      desc: 'From chefs to engineers, photographers to designers, freelancers can discover exciting opportunities to collaborate with yachts and employers worldwide.',
    },
  ];

  return (
    <section className="section-gap">
      <div className="container">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {servicesData?.map((item, idx) => (
            <div
              data-aos="zoom-out"
              key={idx}
              className="border border-[#ffffff1a] bg-[#ffffff05] p-5 md:p-6 rounded-[10px] flex flex-col gap-5 md:gap-8 lg:gap-12"
            >
              <div className="max-w-[50px] md:max-w-[70px] lg:max-w-[107px] w-full">
                <img
                  className="w-full h-full object-cover"
                  src={item?.icon}
                  alt="service icon"
                />
              </div>
              <div className="space-y-2.5 font-Inter">
                <h4 className="text-[17px] md:text-lg text-light font-medium md:font-semibold leading-6">
                  {item?.title}
                </h4>
                <p className="text-base text-[#F2F3F3] font-light leading-6">
                  {item?.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
