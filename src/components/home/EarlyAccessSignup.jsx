const EarlyAccessSignup = () => {
  return (
    <div className="section-gap">
      <div className="container overflow-hidden">
        <form className="gap-5 flex items-center justify-center flex-wrap">
          <input
            type="email"
            className="px-10 py-2.5 rounded-full bg-inherit border text-xl md:text-2xl text-light"
            placeholder="Your Email Address"
            data-aos="fade-right"
          />
          <button
            type="submit"
            className="btn px-10 py-2.5 rounded-full bg-inherit border border-primary text-base sm:text-lg md:text-xl xl:text-2xl bg-primary whitespace-nowrap"
            data-aos="fade-left"
          >
            Sign Up for Early Access – Free for 30 Days!
          </button>
        </form>
      </div>
    </div>
  );
};

export default EarlyAccessSignup;
