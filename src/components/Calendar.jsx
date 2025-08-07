import { useState } from "react";
import leftArrowIcon from "../assets/left-icon.svg";
import rightArrowIcon from "../assets/right-icon.svg";
import bgImg from "../assets/calendar-bg.png";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const today = new Date();

  const getDaysInWeek = (date) => {
    const current = new Date(date);
    const day = current.getDay();
    const diff = current.getDate() - day;

    return Array(7)
      .fill(null)
      .map((_, index) => {
        const d = new Date(current);
        d.setDate(diff + index);
        return d;
      });
  };

  const isToday = (date) => {
    return date.toDateString() === today.toDateString();
  };

  const isSameMonth = (date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const getWeekToShow = () => {
    if (
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    ) {
      // Show current week if we're in the current month
      return getDaysInWeek(today);
    } else {
      // Show first week of the month for other months
      const firstOfMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1
      );
      return getDaysInWeek(firstOfMonth);
    }
  };

  const changeMonth = (increment) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + increment);
    setCurrentDate(newDate);
  };

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const daysToShow = getWeekToShow();

  return (
    <div
      className="p-4 rounded bg-no-repeat bg-center bg-cover bg-[#071218] border-[0.75px] border-white border-opacity-10"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => changeMonth(-1)}
          className="rounded-lg transition-colors"
        >
          <img src={leftArrowIcon} alt="icon" />
        </button>

        <h2 className="text-lg lg:text-xl xl:text-2xl font-Inter font-medium text-light">
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button
          onClick={() => changeMonth(1)}
          className="rounded-lg transition-colors"
        >
          <img src={rightArrowIcon} alt="icon" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {daysToShow.map((date, index) => (
          <div key={index} className="flex flex-col">
            <div
              className={`
                  text-center rounded-t-lg pt-2.5 text-sm xl:text-base
                  ${
                    isToday(date)
                      ? "bg-primary text-[#0F2836]"
                      : "text-light opacity-60"
                  }
                `}
            >
              {weekDays[index]}
            </div>
            <div
              className={`
                  aspect-square flex items-center justify-center rounded-b-lg text-lg xl:text-xl
                  ${
                    isToday(date)
                      ? "bg-primary text-[#0F2836] font-medium"
                      : isSameMonth(date)
                      ? "text-light"
                      : "text-light"
                  }
                `}
            >
              {date.getDate()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
