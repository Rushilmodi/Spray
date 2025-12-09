import React from "react";
import { GoArrowRight } from "react-icons/go";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

const CardList = () => {
  const cards = [
    {
      id: 1,
      img: "https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1474.png?v=1700117820",
      title: "Aromatics Anonymous",
      name: "Article",
      description:
        "We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it, we will...",
      date: "November 16, 2023",
      link: "/articlepage",
    },
    {
      id: 2,
      img: "https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1472.png?v=1700117750",
      title: "The Perfume Diaries",
      name: "Article",
      description:
        "Fragrance microcapsule pigment is an encapsulated fragrance produced by micro-encapsulation technology and can be applied in textile finishing...",
      date: "November 16, 2023",
      link: "/perfumediaries",
    },
    {
      id: 3,
      img: "https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1469.png?v=1700117689",
      title: "Sentimental Surprises",
      name: "Article",
      description:
        "Aromatic microcapsule slowly releases a subtle fragrance, removing odor, relieving stress, and offering emotional stability and...",
      date: "November 16, 2023",
      link: "/sentimental",
    },
    {
      id: 4,
      img: "https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1467.png?v=1700117642",
      title: "The Scent Scribe",
      name: "Article",
      description:
        "Thermal resistance: If high temperature needs to be applied, less than 10 minutes at 230℃ is recommended. A prolonged operation at high...",
      date: "November 16, 2023",
      link: "/scentscribe",
    },
    {
      id: 5,
      img: "https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1465.png?v=1700117611",
      title: "The Scented Haven",
      name: "Article",
      description:
        "Our raw materials derived from nature delivered to us with love by the farmers and the distillers. And since we take a lot from them, we try...",
      date: "November 16, 2023",
      link: "/scentedhaven",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={4}
        navigation
        // pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <div className="bg-white border rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
              <Link to={card.link}>
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-40 object-cover"
                />
              </Link>

              <div className="py-4 px-2 flex flex-col flex-grow">
                <p className="text-sm text-black mb-1">{card.name}</p>
                <h3 className="text-lg font-bold">{card.title}</h3>

                <pre className="text-black text-sm  mb-3 mt-2 whitespace-pre-wrap ">
                  {card.description}
                </pre>


                <div className="flex justify-between gap-5">
                  <Link to='/articlepage'>
                    <button className="flex items-center cursor-pointer mt-auto border bg-black text-white py-2 px-2 rounded-full hover:bg-white hover:text-black transition">
                      Read More <GoArrowRight className="ml-1" />
                    </button>
                  </Link>
                  <p className="text-s w-[120px] text-right mr-2 text-black">
                    {card.date}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardList;
