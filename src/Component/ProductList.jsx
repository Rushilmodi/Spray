import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdCompareArrows, MdOutlineShoppingBag } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from "react-router-dom";

const ProductList = () => {
    const products = [
        {
            id: 1,
            brand: "Rihanna",
            name: "Pegasus Eau De Parfum",
            weightOptions: ["60ml", "50ml"],
            price: 31.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_25130907-77db-42f8-914b-caebe6ddf9ce_600x600.png?v=1700113122",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_bdea8612-3d08-4f82-ba03-3541ab67020d_600x600.png?v=1700113123",
            rating: 3,
            discount: "20%",
            link: "/pegasuseau",
        },
        {
            id: 2,
            brand: "Rihanna",
            name: "Herod Eau De parfum",
            weightOptions: ["80ml", "100ml"],
            price: 16.00,
            oldPrice: 0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_9fb478e8-5bf8-47b2-8632-27e5c0519a52_600x600.png?v=1700112945",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_0fd5c05a-db0a-46e5-a4a4-f43e86a179c1_600x600.png?v=1700112944",
            rating: 0,
            discount: "New",
            link: "/herod",
        },
        {
            id: 3,
            brand: "Rihanna",
            name: "Greenley Eau  De Parfum",
            weightOptions: ["50ml", "75ml"],
            price: 32.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_f89b722a-1739-4b59-9ff9-fbc612c7ab3b_600x600.png?v=1700112789",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_9f32f89b-6c0a-431c-8219-f977cd60e07d_600x600.png?v=1700112789",
            rating: 3,
            discount: "20%",
            link: "/greenley",
        },
        {
            id: 4,
            brand: "Rihanna",
            name: "Carlisle Eau De Parfum",
            weightOptions: ["60ml", "75ml"],
            price: 40.0,
            oldPrice: 0.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_6797f7be-438d-42cd-b925-e1765472a361_600x600.png?v=1700112624",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_50fcc03a-35ee-4f2d-ad66-b04bea0659d1_600x600.png?v=1700112624",
            rating: 0,
            discount: "New",
            link: "/carlisleeau",
        },
        {
            id: 5,
            brand: "Rihanna",
            name: "Althair Eau De Parfum",
            weightOptions: ["75ml", "85ml"],
            price: 32.0,
            oldPrice: 40.0,
            image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_a7608a96-770b-4702-bfbb-a8086da3cf12_600x600.png?v=1700112436",
            image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_58fb376a-3871-47ea-9f91-439c0b1f556f_600x600.png?v=1700112436",
            rating: 0,
            discount: "20%",
            discount: "New",
            link: "/althaireau",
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
                {products.map((product) => (
                    <SwiperSlide key={product.id}>
                        <div className="border bg-white rounded-2xl p-4 relative">
                            <div className="relative w-64  cursor-pointer flex justify-center  overflow-hidden rounded-xl">
                                <Link to={product.link} className="group block relative">
                                    <div className="relative flex justify-center overflow-hidden rounded-xl">
                                        <img
                                            src={product.image1}
                                            alt={product.name}
                                            className="w-32 h-32 mx-auto object-cover mb-4"
                                        />
                                        <img
                                            src={product.image2}
                                            alt="Hover"
                                            className="absolute  w-40 h-32 object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </div>
                                </Link>
                                <div className="absolute  left-0">
                                    <span className="bg-white text-black border text-xs px-2 py-1 rounded-full">
                                        {product.discount}
                                    </span>
                                </div>

                                <div className='pt-2 absolute right-2 '>
                                    <IoMdHeartEmpty className='border rounded w-5 h-5  cursor-pointer' />
                                    <MdCompareArrows className='border rounded my-2 w-5  h-5 cursor-pointer' />
                                    <AiOutlineEye className='border rounded w-5  h-5 cursor-pointer' />
                                </div>
                            </div>


                            <h3 className="text-sm ">{product.brand}</h3>
                            <h2 className="font-semibold text-lg ">{product.name}</h2>

                            <div className="mt-2">
                                <label className="mr-2 font-medium ">Weight:</label>
                                <select className="border  rounded-md w-40 px-2 py-1">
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
                                <button className='flex border cursor-pointer font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default ProductList;
