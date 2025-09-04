import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import Product from './Product';
import './SlideProducts.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

function SlideProducts({ data , title}) {
  console.log(data)
  return (
    <div className='slide-product slide'>
      <div className="container">
        <div className="top-slide slide">
          <h2>{title}</h2>
          <p>Lorem ipsum dolor sit tu aut.</p>
        </div>

        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          modules={[Navigation, Autoplay]}
          slidesPerView={4}
          navigation={true}
          className="mySwiper">
       {data.map((item) => (
  <SwiperSlide key={item.id}>
    <Product item={item} />
  </SwiperSlide>
))}
       
       
        </Swiper>
      </div>
    </div>
  );
}

export default SlideProducts;
