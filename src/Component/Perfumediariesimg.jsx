import React from 'react'
import { SlArrowLeftCircle } from 'react-icons/sl'
import { Link } from 'react-router-dom'

const Perfumediariesimg = () => {
    return (
        <div>
            <div className='pt-30'>
                <div className='bg-[url("https://sprays-workdo.myshopify.com/cdn/shop/files/blog-banner.png?v=1700199963")] bg-cover bg-center  h-[300px] w-full'>
                    <div className='w-[85%] mx-auto'>
                        <div className='flex items-center gap-3 pt-20 text-white cursor-pointer'>
                            <SlArrowLeftCircle className='text-4xl' />
                            <span className='text-sm font-bold'>Back to Home</span>
                        </div>
                        <h2 className='text-white text-4xl font-semibold py-3'>The Perfume Diaries</h2>
                        <div className='flex gap-5 text-white py-3'>
                            <Link to="/blogpage">
                                <button className='bg-white cursor-pointer p-1 text-black w-15 rounded-2xl text-sm'>news</button>
                            </Link>
                            <button className='text-sm hover:bg-white hover:text-black rounded-2xl cursor-pointer w-35 p-1'><span className='font-bold'>Category:</span> article</button>
                            <button className='text-sm hover:bg-white hover:text-black rounded-2xl cursor-pointer w-45'><span className='font-bold'>Date:</span> November 16,2023</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Perfumediariesimg
