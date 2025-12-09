import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdCompareArrows, MdOutlineShoppingBag } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from "react-router-dom";

const Homesilder = () => {
    const products = [
        {
            id: 1,
            brand: "Swiss",
            name: "Valaya Eau De Parfum",
            weightOptions: ["60ml", "80ml"],
            price: 32.0,
            oldPrice: 0.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_9a6876b2-beae-4ed4-af95-1331900080eb_600x600.png?v=1700117105",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_b73caffe-8acf-46f9-a49d-228b958e2609_600x600.png?v=1700117105",
            rating: 3,
            discount: "20%",
            link: "/valayaeau",
        },
        {
            id: 2,
            brand: "Swiss",
            name: "Oriana Eau De Parfum",
            weightOptions: ["90ml"],
            price: 32.00,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_540a9dd3-b974-41ff-8346-0dc24fac402d_600x600.png?v=1700116930",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_5d7f7c06-056c-4471-b62f-78fdb174ffe7_600x600.png?v=1700116930",
            rating: 0,
            discount: "20%",
            link: "/orianaeau",
        },
        {
            id: 3,
            brand: "Swiss",
            name: "Delina La Rosee Eau De...",
            weightOptions: ["50ml", "75ml"],
            price: 32.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_5087c1d9-362a-420a-a8d0-e2fa35f0b92b_600x600.png?v=1700116770",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_6e9dd3e5-441e-47db-9286-6b14dc374a56_600x600.png?v=1700116770",
            rating: 3,
            discount: "20%",
            link: "/delina",
        },
        {
            id: 4,
            brand: "Swiss",
            name: "Delina Eau De Parfum",
            weightOptions: ["90ml", "50ml"],
            price: 32.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_21f660e3-1728-4283-bcfc-4046cfcb730a_600x600.png?v=1700116630",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_3cdf2f99-79de-45fc-ab04-26fbb0fa4a39_600x600.png?v=1700116630",
            rating: 0,
            discount: "20%",
            link: "/delinaeau",
        },
        {
            id: 5,
            brand: "Swiss",
            name: "Cassili Eau De Parfum",
            weightOptions: ["75ml", "85ml"],
            price: 32.0,
            oldPrice: 47.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_9d224ff4-a370-4724-8cc0-394d4af127a3_199x181.png?v=1700116401",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_f25452af-a33b-4e4a-bbe5-21cfde871ef0_199x181.png?v=1700116401",
            rating: 0,
            discount: "32%",
            link: "/product-details",
        },
    ];

    return (
        <div className="max-w-xl mx-auto px-4 py-10">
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
                        <div className="border rounded-2xl p-4 shadow-md hover:shadow-lg transition relative">
                            <div className="relative flex cursor-pointer justify-center  overflow-hidden rounded-xl">
                                <Link to={product.link} className="group block relative">
                                    <div className="relative flex justify-center overflow-hidden rounded-xl">
                                        <img
                                            src={product.image1}
                                            alt={product.name}
                                            className="w-40 h-40 object-cover transition-opacity duration-500 group-hover:opacity-0"
                                        />
                                        <img
                                            src={product.image2}
                                            alt={`${product.name} hover`}
                                            className="absolute w-40 h-40 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                        />
                                    </div>
                                </Link>
                                <div className="absolute  left-0">
                                    <span className="bg-white text-black border text-xs px-2 py-1 rounded-full">
                                        {product.discount}
                                    </span>
                                </div>

                                <div className='pt-1 absolute right-4 '>
                                    <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                                    <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                                    <AiOutlineEye className='border rounded w-5  h-5' />
                                </div>
                            </div>


                            <h3 className="text-gray-500 text-sm">{product.brand}</h3>
                            <h2 className="font-semibold text-lg">{product.name}</h2>

                            <div className="mt-2 ">
                                <label className="mr-2 font-medium">Weight:</label>
                                <select className="border cursor-pointer rounded-md w-40 px-2 py-1">
                                    {product.weightOptions.map((weight, index) => (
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
                                        className={`text-xl ${i < product.rating ? "text-black" : "text-gray-300"
                                            }`}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>

                            <div className='flex pt-3 gap-8 w-200'>
                                <div className="mt-3 flex flex-col">
                                    <span className="font-bold text-sm">${product.price.toFixed(2)} AUD</span>
                                    <span className="line-through text-gray-400 text-sm">
                                        ${product.oldPrice.toFixed(2)} AUD
                                    </span>
                                </div>
                                <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 cursor-pointer rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Homesilder;
