import bannerImg from '@/assets/blog-banner.png';
const BlogBanner = () => {
  return (
    <div className="border border-[#D8D8D8] xl:p-16 lg:p-12 md:p-8 sm:p-6 p-[20px] rounded-[24px] flex md:flex-row flex-col-reverse items-center justify-between gap-5 xl:mt-12 md:mt-10 mt-8 overflow-hidden">
      <div className="basis-[50%] max-w-[671px] w-full">
        <h2
          className="text-light xl:text-2xl md:text-xl text-lg font-bold leading-[120%] xl:mb-[22px] md:mb-[18px] mb-[14px]"
          data-aos="fade-right"
        >
          Trending Post
        </h2>
        <h1
          className="xl:text-[48px] lg:text-[44px] md:text-[40px] sm:text-[36px] text-[32px] text-light font-bold leading-[120%] mb-6"
          data-aos="fade-right"
        >
          New invoicing features to help you get paid faster
        </h1>
        <p
          className="font-Inter text-light text-base leading-[150%]"
          data-aos="fade-right"
        >
          Over the past few months, we’ve added several new features to X
          Invoicing to help any business get paid faster and streamline their
          collection workflows.
        </p>
        <p
          className="font-Inter text-base text-[#B5BCC1] leading-[150%] font-medium xl:mt-14 md:mt-10 mt-6"
          data-aos="fade-right"
        >
          Blogger X l November 8, 2021
        </p>
      </div>

      <div
        className="basis-[50%] rounded-[24px] overflow-hidden max-w-[674px] md:w-full lg:h-full"
        data-aos="fade-left"
      >
        <img
          className="w-full h-full object-cover"
          src={bannerImg}
          alt="banner image"
        />
      </div>
    </div>
  );
};
export default BlogBanner;
