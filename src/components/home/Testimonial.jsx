import { useGetTestimonials } from '@/hook/testimonial.hook'; // adjust path as needed
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import bgLight from '../../assets/bg-light-left.png';
import defaultProfile from '../../assets/profile.png'; // fallback if no avatar

const Testimonial = () => {
  const { data: yachtTestimonials = [], isLoading } = useGetTestimonials();
  console.log('yachtTestimonials', yachtTestimonials);
  return (
    <section className="section-gap relative">
      <img
        className="absolute top-[-600px] left-0 -z-10"
        src={bgLight}
        alt="background light effect image"
      />
      <div className="container overflow-hidden">
        <h2
          className="max-w-[420px] w-full mx-auto section-title"
          data-aos="zoom-out"
        >
          Here’s What <span className="highlight text-shadow-custom">Our</span>{' '}
          <span className="highlight text-shadow-custom">Members</span> Have to
          Say
        </h2>

        {isLoading ? (
          <div className="text-center text-white mt-10">
            Loading testimonials...
          </div>
        ) : (
          <div className="mt-10 max-w-[1177px] w-full mx-auto">
            <Swiper
              slidesPerView={1}
              spaceBetween={10}
              pagination={{ clickable: true }}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              loop={true}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 40 },
              }}
              modules={[Autoplay, Navigation]}
              className="mySwiper"
            >
              {yachtTestimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="rouned-lg p-6 bg-[#0A1318] font-Inter">
                    <div className="w-16 h-16 md:w-[74px] md:h-[74px] overflow-hidden rounded-full">
                      <img
                        className="w-full h-full object-cover"
                        src={item.user?.avatar || defaultProfile}
                        alt="profile"
                      />
                    </div>
                    <p className="mt-4 mb-6 text-sm text-light leading-[164%]">
                      {item.your_review}
                    </p>
                    <div>
                      <h4 className="font-bold text-light text-base leading-[150%] capitalize">
                        {item.user?.first_name} {item.user?.last_name}
                      </h4>
                      <p className="text-sm text-[#DDDBDA] leading-[150%]">
                        {item.review_title}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonial;
