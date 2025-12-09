import React from 'react'
import Navbar from './Navbar'
import { GoArrowRight, GoShareAndroid } from 'react-icons/go'
import Counter from './UniversalFragrances/Counter'
import { GrCut } from 'react-icons/gr'
import CountdownTimer from './UniversalFragrances/CountdownTimer'
import { HiOutlinePencil } from 'react-icons/hi2'
import { FaRegStar } from 'react-icons/fa'
import { IoMdHeartEmpty } from 'react-icons/io'
import { SlArrowLeftCircle } from 'react-icons/sl'
import { Link } from 'react-router-dom'
import ProductImg from './UniversalFragrances/ProductImg'
import { MdOutlineShoppingBag } from 'react-icons/md'
import TestimonialSlider from './TestimonialSlider'
import ProductList from './ProductList'
import Footer from './Footer'

const Millesimemperial = () => {
    return (
        <div>
            <Navbar />

            <div className='flex'>
                <div className='bg-black h-185 w-400 rounded-2xl pt-52'>
                    <div className='flex rounded-2xl gap-10 items-center justify-center h-full w-full ml-10'>
                        <img className='h-[80%] w-[70%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_dbd2b976-c98e-4d44-914c-34ad5f0d9625_440x466.png?v=1700111848" />
                        <div className='flex flex-col gap-5  items-center'>
                            <img className='w-[30%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_dbd2b976-c98e-4d44-914c-34ad5f0d9625_440x466.png?v=1700111848" />
                            <img className='w-[30%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_cb30cfa2-4dc3-4a35-86fa-23e73efcb4b5_126x126.png?v=1700111848" />
                            <img className='w-[30%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/3_d6346a24-af90-4063-80f9-fc270d3d3ed1_126x126.png?v=1700111848" />
                            <img className='w-[30%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/4_935991d1-114f-4a61-a45d-407e0ac6b8f4_126x126.png?v=1700111848" />
                        </div>
                    </div>
                </div>
                <div className='pt-45 bg-white relative'>
                    <div className='pl-5  rounded-2xl'>
                        <div className='flex items-center justify-between '>
                            <Link to='/'>
                                <div className='flex items-center gap-3'>
                                    <SlArrowLeftCircle className='text-3xl text-black' />
                                    <span className='text-black'>Back to Category</span>
                                </div>
                            </Link>
                            <div className='absolute right-25'>
                                <IoMdHeartEmpty className='text-2xl' />
                            </div>

                        </div>
                        <div className='flex items-center gap-2 pt-3'>
                            <div className='flex'>
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>
                            <div className='flex items-center gap-2 '>
                                <HiOutlinePencil className='text-xl' /> Write a Review
                            </div>
                        </div>
                        <div>
                            <h2 className='font-bold text-4xl mt-2'>Millésime Impérial Floral & Crisp</h2>
                            <p className='mt-3'>Millésime Impérial Floral & Crisp is a high-end champagne crafted with a unique blend of flavors. Its light and crisp effervescence is combined with notes of roses, violets and jasmine. Enjoy a bottle of this high quality champagne for a refreshing and flavorful experience.</p>
                        </div>

                        <div>
                            <CountdownTimer />
                        </div>
                        <div className='flex gap-10'>
                            <div className='flex items-center gap-2 mt-3'>
                                <GrCut /> See Sizing Guide
                            </div>

                            <div className='flex items-center gap-2 mt-3'>
                                <GoShareAndroid /> Share
                            </div>
                        </div>

                        <div className='pt-3 flex gap-2'>
                            <span className='font-semibold'>$24.00 AUD</span>
                            <del className='text-gray-500'>$32.00 AUD</del>
                        </div>

                        <div className='pt-1'>
                            <span>Quantity</span>
                            <Counter />
                        </div>

                        <div className='pt-2'>
                            <span>Weight: 100ml</span>
                            <div className='pt-1 flex gap-2'>
                                <button className='border text-[13px] w-12 rounded bg-black text-white cursor-pointer'>100ml</button>
                                <button className='border text-[13px] w-12 rounded bg-white text-black cursor-pointer'>80ml</button>
                            </div>
                        </div>

                        <div className='flex pt-3 gap-3 '>
                            <button className='flex cursor-pointer border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<GoArrowRight /></button>
                            <button className='flex cursor-pointer border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Buy it now</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-[87%] mx-auto'>
                <div>
                    <h2 className='font-bold text-5xl mt-22'>Recently Viewed Products</h2>
                </div>

                <div>
                    <ProductImg />
                </div>
            </div>

            <div className='w-[87%] mx-auto'>
                <div className='mt-40 flex'>
                    <div className='mt-20'>
                        <span className=''>Sprays</span>
                        <h2 className='text-4xl font-bold'>Stellar Explorations</h2>
                        <p className='w-150 py-5'>A space-themed setting is a vast expanse that beckons with its cosmic mysteries and celestial wonders. It encapsulates the boundless universe, featuring celestial bodies, interstellar phenomena, and the enigmatic depths of the cosmos.</p>
                        <div className=''>
                            <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black'>Show more <MdOutlineShoppingBag /> </button>
                        </div>
                    </div>
                    <div>
                        <img className='rounded-2xl ml-8' src="https://sprays-workdo.myshopify.com/cdn/shop/files/decs-img.png?v=1700192820" alt="" />
                    </div>
                </div>
            </div>

            <div className='w-[87%] mx-auto '>
                <div className='text-center mt-20 font-bold text-2xl'>
                    <h2>Customer Reviews</h2>
                </div>
                <div className='flex w-100 mt-5 gap-10  mx-auto'>
                    <div className='mt-2 flex '>
                        <div className='border-r border-gray-400 items-center '>
                            <div className='flex items-center'>
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>

                            <div className='w-50 mr-10'>
                                <span>Be the first to write a review </span>
                            </div>

                        </div>
                    </div>
                    <div className=''>
                        <button className='border bg-black text-white p-3 w-40 font-semibold rounded-4xl'>Write a review</button>
                    </div>
                </div>
            </div>

            <div className='w-[87%] mx-auto'>
                <div>
                    <div className='mt-15'>
                        <TestimonialSlider />
                    </div>
                </div>

                <div className='mt-15'>
                    <h2 className='text-4xl font-bold'>Transforming Surfaces with Spray Mastery</h2>
                </div>
                <div>
                    <ProductList />
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Millesimemperial
