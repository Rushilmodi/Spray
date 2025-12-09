import React from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa6'
import { MdOutlineShoppingBag } from 'react-icons/md'

const Product = () => {
    return (
        <div className='border rounded-2xl bg-white w-70 pl-3 mt-10 h-[450px]'>
            <div className="relative w-64 h-64 overflow-hidden rounded-xl">
                <img
                    src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_25130907-77db-42f8-914b-caebe6ddf9ce_600x600.png?v=1700113122"
                    alt="Default"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 hover:opacity-0"
                />
                <img
                    src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_bdea8612-3d08-4f82-ba03-3541ab67020d_600x600.png?v=1700113123"
                    alt="Hover"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                />
            </div>
            <div>
                <span>Rihanna</span>
                <h2 className='text-xl '>Pegasus Eau De Parfum</h2>
            </div>
            <div className='pt-3'>
                Weight:
                <select className='border rounded-xl w-40 p-1 ml-5'>
                    <option value="number">60ml</option>
                    <option value="number">50ml</option>
                </select>
            </div>
            <div className='flex pt-3'>
                <FaStar />
                <FaStar />
                <FaStar />
                <FaRegStar />
                <FaRegStar />
            </div>
            <div className='flex pt-3 gap-8'>
                <div className='flex flex-col'>
                    <ins>$31.00 AUD</ins>
                    <del>$39.00 AUD</del>
                </div>
                <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
            </div>
        </div>
    )
}

export default Product
