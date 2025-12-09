import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaStar, FaRegStar } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

const TestimonialSlider = () => {
    return (
        <div className="">
            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={20}
                slidesPerView={2}
                navigation
                // pagination={{ clickable: true }}
                className="mySwiper"
            >

                <SwiperSlide>
                    <div className="border-gray-200 border rounded-xl flex p-3">
                        <Link to='/'>
                            <img
                                className="h-30 mt-5"
                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/testi1.png?v=1700136430"
                                alt=""
                            />
                        </Link>
                        <div>
                            <div className="flex justify-between px-2">
                                <h2 className="font-bold text-xl mb-2">Excellent!</h2>
                                <div className="flex gap-2 items-center pr-4">
                                    <div className="flex items-center text-black">
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaRegStar />
                                    </div>
                                    <span>4.5/5.0</span>
                                </div>
                            </div>
                            <p className="w-95 mb-2 text-sm">
                                from cooling systems in industrial machinery to lubrication processes and the creation of various products. They are integral in the production of items ranging from
                            </p>
                            <h6 className="font-bold">Isabel Hanson, SEO Manager</h6>
                        </div>
                    </div>
                </SwiperSlide>


                <SwiperSlide>
                    <div className="border-gray-200 border rounded-xl flex p-3">
                        <Link to='/'>
                            <img
                                className="h-30 mt-5"
                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/testi2.png?v=1700136430"
                                alt=""
                            /></Link>
                        <div>
                            <div className="flex justify-between px-2">
                                <h2 className="font-bold text-xl mb-2">Great Products!!</h2>
                                <div className="flex gap-2 items-center pr-4">
                                    <div className="flex items-center text-black">
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaRegStar />
                                    </div>
                                    <span>4.5/5.0</span>
                                </div>
                            </div>
                            <p className="w-90 mb-2 text-sm">
                                Sprays also facilitate cooling systems in industries dealing with high-temperature processes, effectively dissipating heat through atomized droplets.
                            </p>
                            <h6 className="font-bold">Ewan Sharpe, Developer</h6>
                        </div>
                    </div>
                </SwiperSlide>


                <SwiperSlide>
                    <div className="border-gray-200 border rounded-xl flex p-3">
                        <Link to='/'>
                            <img
                                className="h-30 mt-5"
                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/testi1.png?v=1700136430"
                                alt=""
                            /></Link>
                        <div>
                            <div className="flex justify-between px-2 gap-6">
                                <h2 className="font-bold text-xl mb-2">Great Customer Support</h2>
                                <div className="flex gap-2 items-center pr-4">
                                    <div className="flex items-center text-black">
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaRegStar />
                                    </div>
                                    <span>4.5/5.0</span>
                                </div>
                            </div>
                            <p className="w-95 mb-2 text-sm">
                                Agriculture benefits significantly from sprays, employing them for the controlled distribution of pesticides, fertilizers, and herbicides.
                            </p>
                            <h6 className="font-bold">John Doe, Client</h6>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default TestimonialSlider;
