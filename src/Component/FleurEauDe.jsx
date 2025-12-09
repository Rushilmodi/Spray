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

const FleurEauDe = () => {
    return (
        <div>
            <Navbar />

            <div className='flex'>
                <div className='bg-black h-180 w-500 rounded-2xl pt-52'>
                    <div className='flex rounded-2xl gap-10 items-center justify-center h-full w-full ml-10'>
                        <img className='h-[80%] w-[60%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_92cdb89b-045f-48bb-a69a-e2bdf6e3e919_440x466.png?v=1700113342" />
                        <div className='flex flex-col gap-5  items-center'>
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_92cdb89b-045f-48bb-a69a-e2bdf6e3e919_126x126.png?v=1700113342" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_0a146394-f67c-4edb-ae23-de20b4b71111_126x126.png?v=1700113342" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/3_3df27ab5-7019-4976-987d-3b7ede2692b2_126x126.png?v=1700113342" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/4_1c55e5cf-8417-470a-bb47-f159dc31f3c4_126x126.png?v=1700113342" />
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
                            <h2 className='font-bold text-4xl mt-2'>Fleur Eau De Parfum Fleur</h2>
                            <p className='mt-3'>Fleur Eau De Parfum Fleur is a luxurious, high-quality scent that contains blends of natural ingredients and essential oils to ensure a long-lasting aromatic experience. It offers an alluring combination that is both bright and floral, with notes of bergamot, rose, jasmine, and sandalwood.</p>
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
                            <span className='font-semibold'>$51.00 AUD</span>
                            {/* <del className='text-gray-500'>$39.00 AUD</del> */}
                        </div>

                        <div className='pt-1'>
                            <span>Quantity</span>
                            <Counter />
                        </div>

                        <div className='pt-2'>
                            <span>Weight: 50ml</span>
                            <div className='pt-1 flex gap-2'>
                                <button className='border text-[13px] w-12 cursor-pointer rounded bg-black text-white'>80ml</button>
                                <button className='border text-[13px] w-12 cursor-pointer rounded  hover:bg-black hover:text-white'>70ml</button>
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

export default FleurEauDe
