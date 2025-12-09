import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdCompareArrows, MdOutlineShoppingBag } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from 'react-router-dom';

const UnisexCard = () => {
    const unisex = [
        {
            id: 1,
            brand: "Arabic",
            name: "Dolce&Gabbana Eau De ",
            weightOptions: ["100ml", "150ml"],
            price: 24.0,
            oldPrice: 47.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_66310d0e-ae9b-4e57-ac4f-37dbe594ba95_440x466.png?v=1700115319",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_d4b60e26-1d9b-4251-b42a-e6f1b17aa127_600x600.png?v=1700115319",
            rating: 0,
            discount: "49%",
        },
        {
            id: 2,
            brand: "Arabic",
            name: "Cologne To The Races",
            weightOptions: ["75ml", "95ml"],
            price: 32.00,
            oldPrice: 0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_85f16b05-1187-4a35-978f-0edaa3cc84f9_440x466.png?v=1700115134",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_01ee1320-8362-48af-b5a5-b806a3494e8c_600x600.png?v=1700115134",
            rating: 0,
            discount: "New",
            link: "/colognetotheraces",
        },
        {
            id: 3,
            brand: "Arabic",
            name: "Cologne Sapphire Sea",
            weightOptions: ["100ml"],
            price: 32.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_5df8b6cd-d00e-42c6-b9fe-445ab98d2ba8_440x466.png?v=1700114919",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_fd7a60cf-b793-4089-948e-65c3101347df_600x600.png?v=1700114920",
            rating: 3,
            discount: "20%",
            link: "/colognesapphire",
        },
        {
            id: 4,
            brand: "Arabic",
            name: "Cologne Gripped Rose",
            weightOptions: ["80ml", "60ml"],
            price: 51.0,
            oldPrice: 0.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_33ca4840-53d7-4710-b5f1-41f531fc0a95_440x466.png?v=1700114747",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_c081675d-52c6-4643-b252-a2074e8c228d_600x600.png?v=1700114747",
            rating: 0,
            discount: "New",
            link: "/colognegripped",
        },
        {
            id: 5,
            brand: "Arabic",
            name: "Cologne Arabic Air",
            weightOptions: ["100ml"],
            price: 32.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_d2d78a26-cbfc-4523-a34f-8caae16d7d60_440x466.png?v=1700114486",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_fcdfa7d3-183b-40f8-a409-68e6ec449333_600x600.png?v=1700114486",
            rating: 0,
            discount: "20%",
            discount: "New",
            link: "/colognearabic",
        },
    ];
    return (
        <div className=" mx-auto  px-4 py-10">
            <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={20}
                slidesPerView={4}
                breakpoints={{
                    320: { slidesPerView: 1 },
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 },
                }}
            >
                {unisex.map((unisex) => (
                    <SwiperSlide key={unisex.id}>
                        <div className="border bg-white rounded-2xl p-4 relative">
                            <div className="relative w-64  cursor-pointer flex justify-center  overflow-hidden rounded-xl">
                                <Link to={unisex.link} className="group block relative">
                                    <div className="relative flex justify-center overflow-hidden rounded-xl">
                                        <img
                                            src={unisex.image1}
                                            alt={unisex.name}
                                            className="w-32 h-32 mx-auto object-cover mb-4"
                                        />
                                        <img
                                            src={unisex.image2}
                                            alt="Hover"
                                            className="absolute  w-40 h-32 object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </div>
                                </Link>
                                <div className="absolute  left-0">
                                    <span className="bg-white text-black border text-xs px-2 py-1 rounded-full">
                                        {unisex.discount}
                                    </span>
                                </div>

                                <div className='pt-2 absolute right-3 '>
                                    <IoMdHeartEmpty className='border rounded w-5 h-5  cursor-pointer' />
                                    <MdCompareArrows className='border rounded my-2 w-5  h-5 cursor-pointer' />
                                    <AiOutlineEye className='border rounded w-5  h-5 cursor-pointer' />
                                </div>
                            </div>


                            <h3 className="text-sm ">{unisex.brand}</h3>
                            <h2 className="font-semibold text-lg ">{unisex.name}</h2>

                            <div className="mt-2">
                                <label className="mr-2 font-medium ">Weight:</label>
                                <select className="border  rounded-md w-40 px-2 py-1">
                                    {unisex.weightOptions.map((weight, index) => (
                                        <option key={index} value={weight}>
                                            {weight}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex mt-2">
                                {[...Array(5)].map((_, i) => (
                                    <span
                                        key={i}
                                        className={`text-xl ${i < unisex.rating ? "text-black" : "text-gray-300"
                                            }`}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>

                            <div className='flex pt-3 gap-8 w-200'>
                                <div className="mt-3 flex flex-col">
                                    <span className="font-bold text-sm">${unisex.price.toFixed(2)} AUD</span>
                                    <span className="line-through text-gray-400 text-sm">
                                        ${unisex.oldPrice.toFixed(2)} AUD
                                    </span>
                                </div>
                                <button className='flex border cursor-pointer font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default UnisexCard
