import React from 'react'

const ProductImg = () => {
    const cards = [
        {
            id: 1,
            img: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_9d224ff4-a370-4724-8cc0-394d4af127a3_440x466.png?v=1700116401",
            name: "Pegasus Eau De Parfum",
        },

        {
            id: 2,
            img: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_540a9dd3-b974-41ff-8346-0dc24fac402d_440x466.png?v=1700116930",
            name: "Oriana Eau De Parfum",
        },

        {
            id: 3,
            img: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_25130907-77db-42f8-914b-caebe6ddf9ce_440x466.png?v=1700113122",
            name: "Delina Eau De Parfum",
        },

        {
            id: 4,
            img: "https://sprays-workdo.myshopify.com/cdn/shop/files/1_85f16b05-1187-4a35-978f-0edaa3cc84f9_440x466.png?v=1700115134",
            name: "Cassili Eau De Parfum",
        },
    ];


    return (
        <div className="mx-auto mt-10 flex gap-5">
            {cards.map((card) => (
                <div className="bg-white border  rounded-2xl shadow-md py-2 overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
                    <img
                        src={card.img}
                        alt={card.name}
                        className="w-100 h-50 px-20 object-cover"
                    />

                    <div className="py-2 px-4 flex flex-col flex-grow">
                        <h3 className="text-lg font-semibold">{card.name}</h3>
                    </div>

                    <div className='px-4 flex gap-2'>
                        <span>$31.00AUD</span>
                        <del className='text-gray-500'>$39.00 AUD</del>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ProductImg
