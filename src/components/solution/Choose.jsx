import React from "react";
import TestimonialArc from "../home/TestimonialArc";
import Circle from "./Circle";

const Choose = () => {
  return (
    <section className="section-gap">
      <div className="container">
        <h2 className="section-title" data-aos="zoom-out">
          Why Choose <span className="highlight  text-shadow-custom">Yachtease?</span>
        </h2>
        <Circle />
      </div>
    </section>
  );
};

export default Choose;
