import { Link } from 'react-router';

function JoinBetaTesting() {
  const betaHeaders = ['Limited Spots Available', 'Free for:'];
  const betaTestingPlans = [
    {
      name: 'Yachts',
      price: '0',
      duration: '3 Months',
      features: {
        spotsAvailable: '5 Yachts',
        free: '3 Months from Start Date',
      },
    },
    {
      name: 'Suppliers',
      price: '0',
      duration: '3 Months',
      features: {
        spotsAvailable: '10 Suppliers',
        free: '3 Months from Start Date',
      },
    },
    {
      name: 'Crew',
      price: '0',
      duration: '3 Months',
      features: {
        spotsAvailable: '50 Crew',
        free: '3 Months from Start Date',
      },
    },
    {
      name: 'Freelancers',
      price: '0',
      duration: '3 Months',
      features: {
        spotsAvailable: '10 Freelancers',
        free: '3 Months from Start Date',
      },
    },
  ];

  return (
    <>
      <div className="section-gap">
        <div className="max-w-[555px] w-full mx-auto">
          <h1 className="section-title" data-aos="zoom-out">
            Join Our Beta Testing
          </h1>
          <p
            className="text-base md:text-lg font-Inter text-light font-medium leading-[30px] text-center mt-4"
            data-aos="zoom-out"
          >
            Pre-book your Yachtease beta spot! <br />
            Get 3 months of access from launch (date TBC).
          </p>
        </div>

        <div className="overflow-x-auto bg-[#0A1318] mt-10">
          <table className="table-auto border-collapse w-full text-left">
            <thead>
              <tr>
                <th className="p-4 md:p-5 lg:p-6 xl:p-7 border font-Inter border-[#e6e9f533] border-t-0 border-l-0 min-w-[220px] w-1/5">
                  <div className="text-xs sm:text-sm md:text-base text-[#F9FD9E] px-3 py-1 rounded-[20px] border-[0.5px] border-[#F9FD9E] ml-auto w-fit">
                    Free
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-light mt-4">
                    Beta Testing
                  </h3>
                  <p className="text-sm font-medium leading-5 text-light mt-3">
                    Be among the first to explore Yachtease and shape its future
                    for superyachts!
                  </p>
                </th>
                {betaTestingPlans?.map((plan, index) => (
                  <th
                    key={index}
                    className="p-4 md:p-5 lg:p-6 xl:p-7 font-Inter border border-[#e6e9f533] min-w-[220px] w-1/5 border-t-0"
                  >
                    <h2 className="text-xl md:text-2xl lg:text-[28px] font-bold text-light leading-[120%] mb-1.5">
                      {plan.name}
                    </h2>
                    <p className="text-2xl md:text-3xl lg:text-[40px] font-bold text-light mb-5">
                      ${plan.price}
                      <span className="text-sm text-light leading-5 font-medium ml-1">
                        / {plan.duration}
                      </span>
                    </p>
                    <Link
                      to="#"
                      className="btn btn-primary text-sm font-Inter w-full px-4 py-2.5 lg:p-4 block text-center"
                    >
                      Coming Soon!
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {betaHeaders.map((header, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2 md:px-6 md:py-4 lg:py-5 lg:px-8 border border-[#e6e9f533] border-l-0 text-xs sm:text-sm lg:text-base xl:text-lg text-light font-medium leading-[26px] font-Inter">
                    {header}
                  </td>
                  {betaTestingPlans.map((plan, planIndex) => {
                    const featureKey = Object.keys(plan.features)[index];
                    const feature = plan.features[featureKey];
                    return (
                      <td
                        key={planIndex}
                        className="p-2 md:p-4 border border-[#e6e9f533]"
                      >
                        {typeof feature === 'boolean' ? (
                          feature ? (
                            <div className="flex justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="21"
                                viewBox="0 0 20 21"
                                fill="none"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M11.6125 1.84517C10.6812 1.0591 9.3188 1.0591 8.38749 1.84517L7.53932 2.56106C7.14349 2.89516 6.65365 3.09807 6.1375 3.14172L5.03155 3.23524C3.81717 3.33794 2.85381 4.30131 2.75111 5.51568L2.65759 6.62163C2.61394 7.13778 2.41102 7.62762 2.07692 8.02347L1.36104 8.87162C0.574966 9.80293 0.574967 11.1653 1.36104 12.0966L2.07692 12.9448C2.41102 13.3406 2.61394 13.8305 2.65759 14.3466L2.75111 15.4526C2.85381 16.667 3.81717 17.6304 5.03155 17.733L6.1375 17.8265C6.65365 17.8703 7.14349 18.0731 7.53934 18.4073L8.38749 19.1231C9.3188 19.9091 10.6812 19.9091 11.6125 19.1231L12.4607 18.4073C12.8565 18.0731 13.3464 17.8703 13.8625 17.8265L14.9685 17.733C16.1829 17.6304 17.1462 16.667 17.2489 15.4526L17.3424 14.3466C17.3861 13.8305 17.589 13.3406 17.9231 12.9448L18.639 12.0966C19.425 11.1653 19.425 9.80293 18.639 8.87162L17.9231 8.02346C17.589 7.62762 17.3861 7.13778 17.3424 6.62163L17.2489 5.51568C17.1462 4.30131 16.1829 3.33794 14.9685 3.23524L13.8625 3.14172C13.3464 3.09807 12.8565 2.89516 12.4607 2.56106L11.6125 1.84517ZM14.546 8.77968C14.9854 8.34034 14.9854 7.62803 14.546 7.18869C14.1067 6.74934 13.3944 6.74934 12.955 7.18869L8.75054 11.3932L7.04604 9.68869C6.6067 9.24934 5.89439 9.24934 5.45505 9.68869C5.0157 10.128 5.0157 10.8403 5.45505 11.2797L7.95505 13.7796C8.39439 14.219 9.1067 14.219 9.54604 13.7796L14.546 8.77968Z"
                                  fill="white"
                                />
                              </svg>
                            </div>
                          ) : (
                            <span></span>
                          )
                        ) : (
                          <p className="text-sm font-medium font-Inter text-light leading-5 text-center">
                            {feature}
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="section-gap">
        <div className="container max-[500px]:px-0">
          <form className="gap-5 flex items-center justify-between max-[425px]:flex-col flex-row min-[426px]:border-[0.5px] min-[426px]:border-light min-[426px]:border-opacity-30 bg-[#050E13] rounded-[48px] px-2 sm:px-4 py-2 sm:py-3 lg:w-[60%] w-full mx-auto">
            <input
              type="email"
              className="sm:basis-[60%] px-4 py-2.5 bg-inherit text-xl md:text-2xl text-light opacity-50 min-[426px]:outline-none min-[426px]:border-none max-[425px]:rounded-[48px] max-[425px]:w-full max-[425px]:border-[0.5px] max-[425px]:border-light max-[425px]:border-opacity-30 "
              placeholder="youremail123@gmail.com"
            />
            <button
              type="submit"
              className="btn shrink-0 px-6 sm:px-10 py-2.5 rounded-full bg-inherit border border-primary max-[425px]:w-full text-base sm:text-lg md:text-xl xl:text-2xl bg-primary"
            >
              Join Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default JoinBetaTesting;
