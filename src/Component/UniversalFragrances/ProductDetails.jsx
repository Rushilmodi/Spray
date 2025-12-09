import React from 'react'
import Navbar from '../Navbar'
import { SlArrowLeftCircle } from "react-icons/sl";
import { FaRegStar, FaStar } from 'react-icons/fa';
import { HiOutlinePencil } from "react-icons/hi2";
import { GrCut } from "react-icons/gr";
import { GoArrowRight, GoShareAndroid } from "react-icons/go";
import { IoMdHeartEmpty } from "react-icons/io";
import ProductImg from './ProductImg';
import { MdOutlineShoppingBag } from 'react-icons/md';
import Counter from './Counter';
import { LuSquareUser } from "react-icons/lu";
import TestimonialSlider from '../TestimonialSlider';
import ProductSlider from '../ProductSlider';
import Footer from '../Footer';
import ProductList from '../ProductList';
import { Link } from 'react-router-dom';



const ProductDetails = () => {
    return (
        <div >
            <div>
                <Navbar />
            </div>

            <div className='flex'>
                <div className='bg-black h-170 w-500 rounded-2xl pt-52'>
                    <div className='flex rounded-2xl gap-10 items-center justify-center h-full w-full ml-10'>
                        <img className='h-[80%] w-[60%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_9d224ff4-a370-4724-8cc0-394d4af127a3_440x466.png" />
                        <div className='flex flex-col gap-5  items-center'>
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_9d224ff4-a370-4724-8cc0-394d4af127a3_126x126.png" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_f25452af-a33b-4e4a-bbe5-21cfde871ef0_126x126.png" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/3_f04b69b2-b04c-439a-a13c-a5a748a42e47_126x126.png" />
                            <img className='w-[45%] h-[45%] bg-white rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/4_2cea8529-280b-47fb-a70a-6bfff5512161_126x126.png" />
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
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>
                            <div className='flex items-center gap-2 '>
                                <HiOutlinePencil className='text-xl' /> Write a Review
                            </div>
                        </div>
                        <div>
                            <h2 className='font-bold text-4xl mt-2'>Cassili Eau De Parfum</h2>
                            <p className='w-[75%] mt-3'>Cassili Eau De Parfum is a luxurious fragrance that will leave you feeling confident and ready to take on the day. Its exquisite blend of delicate floral, earthy and powdery accords provide a delicate yet sophisticated scent that is sure to turn heads. With a unique blend of high-quality ingredients, this scent is sure to provide long-lasting durability and a beautiful scent for any occasion.</p>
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
                            <span className='font-semibold'>$31.00 AUD</span>
                            <del className='text-gray-500'>$47.00 AUD</del>
                        </div>

                        <div className='pt-1'>
                            <span>Quantity</span>
                            <Counter />
                        </div>

                        <div className='pt-2'>
                            <span>Weight: 60ml</span>
                            <div className='pt-1 flex gap-2'>
                                <button className='border text-[13px] w-12 rounded hover:bg-black hover:text-white'>60ml</button>
                                <button className='border text-[13px] w-12 rounded hover:bg-black hover:text-white'>50ml</button>
                            </div>
                        </div>

                        <div className='flex pt-3 gap-3'>
                            <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<GoArrowRight /></button>
                            <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Buy it now</button>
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
                <div className='flex'>
                    <div className='mt-2 border-r  border-gray-300 w-90'>
                        <div className='flex items-center gap-2'>
                            <div className='flex items-center'>
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>
                            <div>
                                5.00 out of 5
                            </div>
                        </div>
                        <div className='flex items-center gap-2 py-2'>
                            <span>Based on 2 reviews </span>
                            <img src="https://judgeme-public-images.imgix.net/judgeme/logos/verified-checkmark.svg" alt="" />
                        </div>
                    </div>
                    <div className='flex pl-15 mt-5 flex-col gap-2 border-r border-gray-300 w-120'>
                        <div className='flex gap-5 items-center'>
                            <div className='flex items-center'>
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />

                            </div>
                            <div className='flex'>
                                <div className='bg-black border h-3 w-40'></div>
                            </div>
                            <div className='text-gray-400'>
                                <span>2</span>
                            </div>
                        </div>


                        <div className='flex gap-5 items-center'>
                            <div className='flex items-center'>
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaRegStar />
                            </div>
                            <div className='flex'>
                                <div className='bg-gray-200  h-3 w-40'></div>
                            </div>
                            <div className='text-gray-400'>
                                <span>0</span>
                            </div>
                        </div>


                        <div className='flex gap-5 items-center'>
                            <div className='flex items-center'>
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>
                            <div className='flex'>
                                <div className='bg-gray-200  h-3 w-40'></div>
                            </div>
                            <div className='text-gray-400'>
                                <span>0</span>
                            </div>
                        </div>


                        <div className='flex gap-5 items-center'>
                            <div className='flex items-center'>
                                <FaStar />
                                <FaStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>
                            <div className='flex'>
                                <div className='bg-gray-200  h-3 w-40'></div>
                            </div>
                            <div className='text-gray-400'>
                                <span>0</span>
                            </div>
                        </div>


                        <div className='flex gap-5 items-center'>
                            <div className='flex items-center'>
                                <FaStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                                <FaRegStar />
                            </div>
                            <div className='flex'>
                                <div className='bg-gray-200  h-3 w-40'></div>
                            </div>
                            <div className='text-gray-400'>
                                <span>0</span>
                            </div>
                        </div>
                    </div>
                    <div className='mt-12 ml-50'>
                        <button className='border bg-black text-white p-3 w-40 font-semibold rounded-4xl'>Write a review</button>
                    </div>
                </div>
            </div>

            <div className='w-[87%] mx-auto'>
                <div className='border border-gray-300 mt-10 h-40 rounded-2xl p-5'>
                    <div className='flex justify-between border-b border-gray-300'>
                        <div className='flex items-center mb-3 '>
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>

                        <div className='text-gray-400'>
                            08/29/2024
                        </div>
                    </div>

                    <div className='flex items-center mt-5 gap-3'>
                        <LuSquareUser className='text-3xl' />
                        <span>Sensok</span>
                    </div>
                    <div className='pt-3'>
                        <p>Test comment, but i haven't bought the product yet</p>
                    </div>
                </div>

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

            <div className='mt-30'>
                <Footer />
            </div>
        </div>
    )
}

export default ProductDetails
