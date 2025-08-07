import React from 'react';
import calendericon from '../assets/calender.svg';
import dateIcon from '../assets/date-icon.svg';
import dollarIcon from '../assets/dollar-icon.svg';
import locationIcon from '../assets/location.svg';

function SupplierJobCard({
  id,
  companyLogo,
  company,
  position,
  open,
  location,
  minSalary,
  maxSalary,
  applyStartDate,
  applyEndDate,
  postedTime,
  onSelectedJob,
  status,
}) {
  const handleClickJob = () => {
    onSelectedJob(id);
  };
  return (
    <div className="p-3 sm:p-5 text-light border-[0.75px] border-white border-opacity-10 rounded flex flex-col gap-4 sm:gap-6">
      <div className="flex justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          <img src={companyLogo} alt="yacht" className="h-full" />
          <div>
            <p className="text-sm sm:text-base font-semibold leading-6">
              {company}
            </p>
            <p className="text-xs sm:text-sm font-light leading-[14px] text-light text-opacity-70">
              {position}
            </p>
          </div>
        </div>
        <button
          onClick={handleClickJob}
          className="bg-[#4A90E21A] bg-opacity-10 px-2 rounded h-max"
        >
          <span className="text-[#4A90E2] text-sm sm:text-base leading-6">
            {status === 'applied' ? 'Applied' : 'Open'}
          </span>
        </button>
      </div>
      <div className="flex flex-col gap-2 sm:gap-4">
        <div className="flex items-center gap-2">
          <img
            src={locationIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
          />
          <p className="text-xs sm:text-sm leading-5">{location}</p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={dollarIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
          />
          <p className="text-xs sm:text-sm leading-5">
            ${minSalary}-${maxSalary} USD
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={calendericon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
          />
          <p className="text-xs sm:text-sm leading-5">
            {applyStartDate} - {applyEndDate}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={dateIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-6 sm:h-6"
          />
          <p className="text-xs sm:text-sm leading-5 text-light text-opacity-70">
            Posted {postedTime} Mins Ago
          </p>
        </div>
      </div>
    </div>
  );
}

export default SupplierJobCard;
