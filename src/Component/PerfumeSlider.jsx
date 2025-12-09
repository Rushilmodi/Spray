import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdCompareArrows, MdOutlineShoppingBag } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from "react-router-dom";

const PerfumeSlider = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    const perfumes = [
        {
            id: 1,
            brand: "Rihanna",
            name: "Pegasus Eau De Parfum",
            weightOptions: ["60ml", "50ml"],
            price: 31.0,
            oldPrice: 39.0,
            image1:
                "https://sprays-workdo.myshopify.com/cdn/shop/files/1_25130907-77db-42f8-914b-caebe6ddf9ce_600x600.png?v=1700113122",
            image2:
                "https://sprays-workdo.myshopify.com/cdn/shop/files/2_bdea8612-3d08-4f82-ba03-3541ab67020d_600x600.png?v=1700113123",
            rating: 3,
            discount: "20%",
            link: "/pegasuseau",
        },
        {
            id: 2,
            brand: "Rihanna",
            name: "Herod Eau De Parfum",
            weightOptions: ["80ml", "100ml"],
            price: 16.0,
            oldPrice: 70.0,
            image1:
                "https://sprays-workdo.myshopify.com/cdn/shop/files/1_9fb478e8-5bf8-47b2-8632-27e5c0519a52_600x600.png?v=1700112945",
            image2:
                "https://sprays-workdo.myshopify.com/cdn/shop/files/2_0fd5c05a-db0a-46e5-a4a4-f43e86a179c1_600x600.png?v=1700112944",
            rating: 0,
            discount: "New",
            link: "/herod",
        },
        {
            id: 3,
            brand: "Rihanna",
            name: "Greenley Eau  De Parfum",
            weightOptions: ["50ml", "75ml"],
            price: 31.0,
            oldPrice: 39.0,
            image1:
                "https://sprays-workdo.myshopify.com/cdn/shop/files/1_f89b722a-1739-4b59-9ff9-fbc612c7ab3b_600x600.png?v=1700112789",
            image2:
                "https://sprays-workdo.myshopify.com/cdn/shop/files/2_9f32f89b-6c0a-431c-8219-f977cd60e07d_600x600.png?v=1700112789",
            rating: 3,
            discount: "20%",
            link: "/greenley",
        },
    ];

    return (
        <div className="flex justify-center items-center my-15">
            <div className="relative w-[290px]">
                <Swiper
                    direction="vertical"
                    slidesPerView={1}
                    spaceBetween={30}
                    // navigation={true}
                    mousewheel={true}
                    modules={[Navigation]}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                    className="h-[500px]"
                >
                    {perfumes.map((p) => (
                        <SwiperSlide key={p.id}>
                            <div className="border bg-white rounded-2xl p-5 shadow-md hover:shadow-2xl transition-all duration-300 group relative">

                                <div className="absolute top-3 left-3">
                                    <span className="bg-white text-black border text-xs px-2 py-1 rounded-full">
                                        {p.discount}
                                    </span>
                                </div>

                                <div className="absolute top-3 right-3 flex flex-col gap-2">
                                    <IoMdHeartEmpty className="border rounded p-1 w-6 h-6 cursor-pointer" />
                                    <MdCompareArrows className="border rounded p-1 w-6 h-6 cursor-pointer" />
                                    <AiOutlineEye className="border rounded p-1 w-6 h-6  cursor-pointer" />
                                </div>

                                <div className="relative cursor-pointer flex justify-center mt-4 overflow-hidden">
                                    <Link to={p.link} className="group block relative">
                                        <div className="relative flex justify-center overflow-hidden rounded-xl">
                                            <img
                                                src={p.image1}
                                                alt={p.name}
                                                className="w-40 h-40 object-contain transition-opacity duration-500 group-hover:opacity-0"
                                            />
                                            <img
                                                src={p.image2}
                                                alt="hover"
                                                className="absolute w-40 h-40 object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                            />
                                        </div>
                                    </Link>
                                </div>


                                <div className="">
                                    <h3 className="text-black text-sm">{p.brand}</h3>
                                    <h2 className="text-xl mt-1">{p.name}</h2>

                                    <div className="mt-3 flex items-center gap-2">
                                        <label className="text-sm font-medium">Weight:</label>
                                        <select className="border w-full cursor-pointer rounded-md px-2 py-1 text-sm">
                                            {p.weightOptions.map((w, i) => (
                                                <option key={i}>{w}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex mt-2">
                                        {[...Array(5)].map((_, i) => (
                                            <span
                                                key={i}
                                                className={i < p.rating ? "text-black" : "text-gray-400"}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex justify-between">
                                        <div className="mt-3 flex flex-col">
                                            <span className="font-bold text-sm">${p.price.toFixed(2)} AUD</span>
                                            <span className="line-through text-gray-400 text-sm">
                                                ${p.oldPrice.toFixed(2)} AUD
                                            </span>
                                        </div>


                                        <button className="mt-4 px-2 flex justify-center items-center gap-2 bg-black text-white py-2 rounded-full cursor-pointer hover:bg-white hover:text-black border transition">
                                            Add to Cart <MdOutlineShoppingBag />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="absolute right-[-60px] top-1/3 -translate-y-1/2 flex flex-col items-center text-white font-semibold text-sm">
                    <span className=" mb-2 text-5xl text-white">↑</span>
                    <div className="flex flex-col items-center space-y-2">
                        {perfumes.map((_, index) => (
                            <span
                                key={index}
                                onClick={() => {
                                    swiperRef.current.slideTo(index);
                                    setActiveIndex(index);
                                }}
                                className={`cursor-pointer  ${activeIndex === index
                                    ? " text-3xl font-bold"
                                    : "text-white"
                                    }`}
                            >
                                0{index + 1}
                            </span>
                        ))}
                    </div>
                    <span className="mt-2 text-5xl text-white">↓</span>
                </div>
            </div>
        </div>
    );
};

export default PerfumeSlider;
