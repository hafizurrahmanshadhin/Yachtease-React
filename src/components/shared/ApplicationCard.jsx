import calendericon from '../../assets/calender.svg';
import dateIcon from '../../assets/date-icon.svg';
import dollarIcon from '../../assets/dollar-icon.svg';
import locationIcon from '../../assets/location.svg';

export default function ApplicationCard({ application }) {
  return (
    <div className="flex flex-col items-start gap-[20px] p-[20px] rounded-[4px] border border-[rgba(252,254,232,0.10)]">
      <div className="flex justify-between w-full">
        <div>
          <p className="text-[#FFF] text-[16px] font-semibold leading-[24px] [font-feature-settings:'liga_0','clig_0']">
            {application.company}
          </p>
          <p className="text-[#B5BCC1] text-[14px] font-normal leading-[20px]">
            {application.position}
          </p>
        </div>
        <button className="bg-[#4A90E21A] bg-opacity-10 px-2 rounded h-max">
          <span className="text-[#4A90E2] text-sm sm:text-base leading-6">
            {application.status === 'applied' ? 'Applied' : 'Open'}
          </span>
        </button>
      </div>
      <div className="flex flex-col gap-2 sm:gap-4">
        <div className="flex items-center gap-2">
          <img
            src={locationIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-5 sm:h-5"
          />
          <p className="text-[#FFF] text-[14px] font-normal leading-[20px] font-Poppins">
            {application.location}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={dollarIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-5 sm:h-5"
          />
          <p className="text-[#FFF] text-[14px] font-normal leading-[20px] font-Poppins">
            ${application.minSalary}-${application.maxSalary} USD
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={calendericon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-5 sm:h-5"
          />
          <p className="text-[#FFF] text-[14px] font-normal leading-[20px] font-Poppins">
            {application.applyStartDate} - {application.applyEndDate}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img
            src={dateIcon}
            alt="icon"
            className="shrink-0 w-4 h-4 sm:w-5 sm:h-5"
          />
          <p className="text-[#FFF] text-[14px] font-normal leading-[20px] font-Poppins">
            Posted {application.postedTime} Mins Ago
          </p>
        </div>
      </div>
    </div>
  );
}
