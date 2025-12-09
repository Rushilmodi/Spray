import React from 'react';
import { GoArrowRight } from 'react-icons/go';
import { Link } from 'react-router-dom';

const Blogcard = () => {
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
    <div className="grid w-[87%] mx-auto lg:grid-cols-4 gap-6 p-6">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white border border-gray-200 rounded-2xl  overflow-hidden  flex flex-col"
        >
          <Link to={card.link}>
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-40 object-cover border cursor-pointer"
            />
          </Link>

          <div className="py-4 px-3 flex flex-col flex-grow">
            <p className="text-sm text-black mb-1">{card.name}</p>
            <h3 className="text-lg font-bold">{card.title}</h3>

            <p className="text-black text-sm mb-3 mt-2">
              {card.description}
            </p>

            <div className="flex justify-between items-center gap-5 mt-auto">
              <Link to={card.link}>
                <button className="flex items-center font-bold border bg-black text-white w-30 py-2  px-3 rounded-full cursor-pointer hover:bg-white hover:text-black transition text-sm">
                  Read More <GoArrowRight className="ml-1" />
                </button>
              </Link>
              <p className="text-right text-sm text-black ">{card.date}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Blogcard;
