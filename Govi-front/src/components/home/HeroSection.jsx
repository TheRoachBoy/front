import { FaArrowRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import BlurText from './BlurText';
import TextType from './TextType';

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-br from-green-100 via-green-200 to-emerald-300 flex items-center py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Text Content */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 leading-tight">
            <BlurText
              text="Fresh Produce, Directly From Farm To Your Table"
              className="inline-block"
              direction="top"
            />
          </h1>

          <p className="mt-4 text-sm text-gray-600 max-w-lg mx-auto md:mx-0">
            <TextType text="Discover fresh produce from our wide range of categories, including vegetables, fruits, grains, and more. Buy directly from the farm, ensuring quality and freshness." />
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300 ease-in-out">
              Shop Now <FaArrowRight className="inline-block ml-2" />
            </button>

            <button className="px-6 py-3 rounded-2xl border-2 border-emerald-600 text-emerald-600 font-semibold bg-white shadow-md hover:text-black hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out">
              Become a Seller
            </button>
          </div>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          speed={800}
          slidesPerView={1}
          className="w-full max-w-xs sm:max-w-sm mt-6 md:mt-0 bg-white rounded-2xl text-center shadow-xl"
        >
          {[
            {
              title: "Register",
              img: "https://img.icons8.com/color/96/000000/contract.png",
              desc: "Create your farmer account in just 2 minutes."
            },
            {
              title: "Place Ad",
              img: "https://img.icons8.com/color/96/000000/camera.png",
              desc: "List your fresh produce with attractive photos."
            },
            {
              title: "Manage Ads",
              img: "https://img.icons8.com/color/96/000000/bar-chart.png",
              desc: "Track your listings and update inventory."
            },
            {
              title: "Track Sales",
              img: "https://img.icons8.com/color/96/000000/cash.png",
              desc: "Monitor your earnings and customer feedback."
            }
          ].map((slide, index) => (
            <SwiperSlide key={index} className='p-8'>
              <h1 className='text-lg font-bold mb-2'>How Farmers Get Started</h1>
              <img src={slide.img} alt={slide.title} className='mx-auto mb-2 w-20 h-20 object-contain' />
              <h3 className='text-md font-bold'>{slide.title}</h3>
              <p className="text-sm text-gray-600">{slide.desc}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default HeroSection;
