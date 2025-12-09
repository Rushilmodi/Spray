import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdCompareArrows, MdOutlineShoppingBag } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";
import { AiOutlineEye } from "react-icons/ai";
import { Link } from "react-router-dom";

const Card = () => {
  const Cards = [
    {
      id: 1,
      brand: "Rihanna",
      name: "Velvet Oud Eau De Parfum",
      weightOptions: ["60ml"],
      price: 32.0,
      oldPrice: 48.0,
      image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_e1abb872-35be-470a-b3e7-3c42bacc6567_600x600.png?v=1700114129",
      image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_a5a2fd15-9c7d-411d-b204-decded324f62_600x600.png?v=1700114129",
      rating: 3,
      discount: "32%",
      link: "/velvet",
    },
    {
      id: 2,
      brand: "Rihanna",
      name: "Royal Musk Eau De Parfum",
      weightOptions: ["80ml", "60ml"],
      price: 32.00,
      oldPrice: 0.0,
      image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_ccd8c110-4c47-4b42-a8f9-5497d57341b8_600x600.png?v=1700113937",
      image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_0a96e571-03f6-4722-8d50-7a599dadd27f_600x600.png?v=1700113937",
      rating: 0,
      discount: "New",
      link: "/royalmusk",
    },
    {
      id: 3,
      brand: "Rihanna",
      name: "Nuit Intense Eau De Parfum",
      weightOptions: ["80ml", "65ml"],
      price: 32.0,
      oldPrice: 40.0,
      image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_1d303688-f433-4914-a32b-de7a7a050bb9_600x600.png?v=1700113726",
      image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_b1de8c97-b2e8-4d6b-9e4a-259c53845a76_600x600.png?v=1700113726",
      rating: 3,
      discount: "20%",
      link: "/nuitintense",
    },
    {
      id: 4,
      brand: "Rihanna",
      name: "Fusion Aqua Eau De Parfum",
      weightOptions: ["60ml", "70ml"],
      price: 32.0,
      oldPrice: 40.0,
      image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_2d185b68-6bcf-4c58-8ead-ac10508eb9eb_600x600.png?v=1700113517",
      image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_a7604a8d-31b4-4358-b398-b9b2b1c2cb82_600x600.png?v=1700113517",
      rating: 0,
      discount: "New",
      link: "/fusionaqua",
    },
    {
      id: 5,
      brand: "Rihanna",
      name: "Fleur Eau De Parfum Fleur",
      weightOptions: ["50ml", "70ml"],
      price: 51.0,
      oldPrice: 0,
      image1: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_92cdb89b-045f-48bb-a69a-e2bdf6e3e919_600x600.png?v=1700113342",
      image2: "https://sprays-workdo.myshopify.com/cdn/shop/files/2_0a146394-f67c-4edb-ae23-de20b4b71111_600x600.png?v=1700113342",
      rating: 0,
      discount: "20%",
      link: "/fleureaude",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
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
        {Cards.map((card) => (
          <SwiperSlide key={card.id}>
            <div className="border rounded-2xl p-4 shadow-md hover:shadow-lg transition relative">
              <div className="relative w-64 cursor-pointer flex justify-center overflow-hidden rounded-xl">
                <Link to={card.link} className="group block relative">
                  <div className="relative flex justify-center overflow-hidden rounded-xl">
                    <img
                      src={card.image1}
                      alt={card.name}
                      className="w-32  h-32 mx-auto object-cover mb-4"
                    />
                    <img
                      src={card.image2}
                      alt="Hover"
                      className="absolute w-40 h-32 object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                    />
                  </div>
                </Link>
                <div className="absolute  left-0">
                  <span className="bg-white text-black border text-xs px-2 py-1 rounded-full">
                    {card.discount}
                  </span>
                </div>

                <div className='pt-2 absolute right-5 '>
                  <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                  <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                  <AiOutlineEye className='border rounded w-5  h-5' />
                </div>
              </div>


              <h3 className="text-gray-500 text-sm">{card.brand}</h3>
              <h2 className="font-semibold text-lg">{card.name}</h2>

              <div className="mt-2">
                <label className="mr-2 font-medium">Weight:</label>
                <select className="border cursor-pointer rounded-md w-40 px-2 py-1">
                  {card.weightOptions.map((weight, index) => (
                    <option key={index} value={weight}>
                      {weight}
                    </option>
                  ))}
                </select>
              </div>


              <div className='flex pt-3 gap-8 w-200'>
                <div className="mt-3 flex flex-col">
                  <span className="font-bold text-sm">${card.price.toFixed(2)} AUD</span>
                  <span className="line-through text-gray-400 text-sm">
                    ${card.oldPrice.toFixed(2)} AUD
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

export default Card;
