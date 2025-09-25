import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import "./Library.css"; 

export default function Library() {
  return (
    <div className="library-container">
    
      <Swiper
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
        style={{ height: "100%" }}
      >
       
        <SwiperSlide>
          <h3>Computer Science</h3>
          <Swiper
            spaceBetween={10}
            slidesPerView={3}
            navigation
            modules={[Navigation]}
          >
            <SwiperSlide>Algorithms</SwiperSlide>
            <SwiperSlide>Databases</SwiperSlide>
            <SwiperSlide>Networking</SwiperSlide>
            <SwiperSlide>AI / ML</SwiperSlide>
          </Swiper>
        </SwiperSlide>

        <SwiperSlide>
          <h3>Philosophy</h3>
          <Swiper
            spaceBetween={10}
            slidesPerView={3}
            navigation
            modules={[Navigation]}
          >
            <SwiperSlide>Metaphysics</SwiperSlide>
            <SwiperSlide>Epistemology</SwiperSlide>
            <SwiperSlide>Logic</SwiperSlide>
            <SwiperSlide>Ethics</SwiperSlide>
          </Swiper>
        </SwiperSlide>

      
        <SwiperSlide>
          <h3>Languages</h3>
          <Swiper
            spaceBetween={10}
            slidesPerView={3}
            navigation
            modules={[Navigation]}
          >
            <SwiperSlide>English</SwiperSlide>
            <SwiperSlide>French</SwiperSlide>
            <SwiperSlide>Spanish</SwiperSlide>
            <SwiperSlide>Hindi</SwiperSlide>
          </Swiper>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
