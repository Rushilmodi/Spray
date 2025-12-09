import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdOutlineShoppingBag } from "react-icons/md";
import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router-dom";

const Unisexcards = () => {
    const products = [
        {
            id: 1,
            name: "Men",
            description:
                "In agriculture, sprays are used to apply fertilizers, pesticides, and herbicides to crops, ensuring...",
            image: "https://sprays-workdo.myshopify.com/cdn/shop/files/card-img-2.png?v=1700133773",
        },
        {
            id: 2,
            name: "Trending",
            description:
                "Additionally, in the manufacturing sector, sprays are integral to cooling systems, lubrication...",
            image: "https://sprays-workdo.myshopify.com/cdn/shop/files/card-img-3.png?v=1700133773",
        },
        {
            id: 3,
            name: "Solid perfume",
            description:
                "Oral sprays are used for localized medication delivery or to facilitate swallowing in individuals with...",
            image: "https://sprays-workdo.myshopify.com/cdn/shop/files/card-img-2.png?v=1700133773",
        },
    ];

    return (
        <div className="max-w-xl mx-auto px-4 ">
            <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={20}
                slidesPerView={2}
                breakpoints={{
                    320: { slidesPerView: 1 },
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 2 },
                }}
            >
                {products.map((product) => (
                    <SwiperSlide key={product.id}>
                        <div className=" rounded-2xl relative">
                            <div
                                className="relative bg-cover border bg-center w-65 h-65 rounded-2xl overflow-hidden"
                                style={{ backgroundImage: `url(${product.image})` }}
                            >
                                <div className="p-5">
                                    <h2 className="text-white font-bold text-xl">{product.name}</h2>
                                    <p className="text-white pt-5 w-55 text-sm">
                                        {product.description}
                                    </p>

                                    <div className='flex gap-8 w-200'>
                                        <Link to='/productpage'>
                                            <button className='flex border cursor-pointer mt-18 font-semibold items-center p-2 bg-white text-black gap-2 rounded-4xl hover:text-white hover:bg-[rgba(0,0,0,0.1)]'>Check More Products<GoArrowRight /></button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Unisexcards;
