import React from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa6'
import { MdOutlineShoppingBag } from 'react-icons/md'
import Product from './Product'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Pagination, Navigation } from 'swiper/modules';


const ProductSlider = () => {
    return (
        <div className='relative h-100'>
            <Swiper
                // pagination={{}}
                slidesPerView={4}
                navigation={true}
                modules={[Pagination, Navigation]}
                className="mySwiper"
            >
                <SwiperSlide><Product /></SwiperSlide>
                <SwiperSlide><Product /></SwiperSlide>
                <SwiperSlide><Product /></SwiperSlide>
                <SwiperSlide><Product /></SwiperSlide>
                <SwiperSlide><Product /></SwiperSlide>

            </Swiper>

        </div>
    )
}

export default ProductSlider
