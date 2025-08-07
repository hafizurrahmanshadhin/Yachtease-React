import React, { useState } from "react";
import profile from "../../assets/profile.png";
import profile2 from "../../assets/profile2.png";
import profile3 from "../../assets/profile3.png";
import profile4 from "../../assets/profile4.png";

const TestimonialsArc = () => {
  return (
    <div className="section-gap">
      <div className="relative mx-auto sm:w-[480px] w-[380px] sm:h-[480px] h-[380px]">
      <div className="relative sm:w-full w-[80%] sm:h-full h-[80%] sm:mx-0 mx-auto flex justify-center items-center border-[30px] border-[#F9FD9E] rounded-full animate-[rotate_20s_linear_infinite]">
        <div className="icon-block absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={profile}
            alt="web design icon"
            className="w-[86%] animate-[rotate-reverse_20s_linear_infinite]"
          />
        </div>
        <div className="icon-block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
          <img
            src={profile2}
            alt="game design icon"
            className="w-[86%] animate-[rotate-reverse_20s_linear_infinite]"
          />
        </div>
        <div className="icon-block absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
          <img
            src={profile3}
            alt="game dev icon"
            className="w-[86%] animate-[rotate-reverse_20s_linear_infinite]"
          />
        </div>
        <div className="icon-block absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={profile4}
            alt="ui-ux icon"
            className="w-[100%] animate-[rotate-reverse_20s_linear_infinite]"
          />
        </div>
      </div>
    </div>
    </div>
  );
};

export default TestimonialsArc;
