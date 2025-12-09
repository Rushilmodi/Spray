import React from 'react'
import Navbar from './Navbar'
import { GoArrowRight, GoShareAndroid } from 'react-icons/go'
import Counter from './UniversalFragrances/Counter'
import { GrCut } from 'react-icons/gr'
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

const SilverMountain = () => {
    return (
        <div>
            <Navbar />

            <div className='flex'>
                <div className='bg-black h-180 w-500 rounded-2xl pt-52'>
                    <div className='flex rounded-2xl gap-10 items-center justify-center h-full w-full ml-10'>
                        <img className='h-[80%] w-[60%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_4541aed2-7d9f-486a-a05c-644c056533b7_126x126.png?v=1700111957" />
                        <div className='flex flex-col gap-5  items-center'>
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_4541aed2-7d9f-486a-a05c-644c056533b7_126x126.png?v=1700111957" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_318594d5-0eb1-406d-a13b-313d04f21b44_126x126.png?v=1700111957" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/3_abcabea4-9793-470e-b5c1-10418e0d53aa_126x126.png?v=1700111957" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/4_e3e85086-08de-4e12-807e-e9da903419b9_126x126.png?v=1700111957" />
                        </div>
                    </div>
                </div>
                <div className='pt-45 bg-white relative'>
                    <div className='pl-5  rounded-2xl'>
                        <div className='flex items-center justify-between '>
                            <Link to='/'>
                                <div className='flex items-center gap-3'>
                                    <SlArrowLeftCircle className='text-4xl' /> Back to Category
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
                            <h2 className='font-bold text-4xl mt-2'>Silver Mountain Water Citrus & Rich</h2>
                            <p className='mt-3'>Silver Mountain Water Citrus & Rich is the perfect balance of sparkling spring water and natural citrus and rich flavors. Silver Mountain Water is enriched with minerals, delivering a subtly sweet and refreshing taste. It's the perfect all-natural beverage for a refreshing break.</p>
                        </div>

                        {/* <div>
                            <CountdownTimer />
                        </div> */}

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
                            <del className='text-gray-500'>$48.00 AUD</del>
                        </div>

                        <div className='pt-1'>
                            <span>Quantity</span>
                            <Counter />
                        </div>

                        <div className='pt-2'>
                            <span>Weight: 75ml</span>
                            <div className='pt-1 flex gap-2'>
                                <button className='border text-[13px] w-12 cursor-pointer rounded bg-black text-white'>75ml</button>
                            </div>
                        </div>

                        <div className='flex pt-3 gap-3'>
                            <button className='flex border font-semibold cursor-pointer items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<GoArrowRight /></button>
                            <button className='flex border font-semibold cursor-pointer items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Buy it now</button>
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

export default SilverMountain
