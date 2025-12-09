import React, { useState } from 'react'
import Navbar from './Navbar'
import { MdCompareArrows, MdOutlineShoppingBag } from "react-icons/md";
import { LuCirclePlay } from "react-icons/lu";
import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";
import { GoArrowRight } from "react-icons/go";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import EmailInput from './EmailInput';
import CardList from './CardList';
import Footer from './Footer';
import TestimonialSlider from './TestimonialSlider';
import ProductList from './ProductList';
import ProductCard from './Productcard';
import Homesilder from './Homesilder';
import Unisexcards from './Unisexcards';
import { Link } from "react-router-dom";
import { IoMdHeartEmpty } from 'react-icons/io';
import { AiOutlineEye } from 'react-icons/ai';
import PerfumeSlider from './PerfumeSlider';
import UnisexCard from './UnisexCard';
import Card from './Collection/Card';




const Home = () => {
    const [perfumes, setPerfumes] = useState("Fragrances")
    return (
        <div>
            <Navbar />
            <div className='pt-24'>
                <div className='bg-[url("https://sprays-workdo.myshopify.com/cdn/shop/files/home-bg.png?v=1700128841")] bg-cover bg-center h-[600px] w-full'>
                    <div className='w-[85%] mx-auto pt-20 flex'>
                        <div className='w-[80%] my-15'>
                            <span className='text-white text-1xl font-semibold' >Spray</span>
                            <h2 className='text-white text-5xl font-bold my-5 w-[70%]'>The World of Spray Techniques</h2>
                            <p className='text-white w-120 text-sm'>The art of spray painting encapsulates an explosion of colors and creativity. With a swift movement, aerosol cans release a fine mist that transforms ordinary surfaces into vibrant masterpieces.</p>
                            <div className='flex items-center gap-3'>
                                <Link to='/productpage'>
                                    <button className='text-white border-black cursor-pointer my-5 gap-2 flex items-center bg-black p-2 rounded-4xl font-semibold hover:bg-white hover:text-black'>Check More Products <MdOutlineShoppingBag /></button></Link>
                                <div className='flex items-center text-white gap-3'>
                                    <LuCirclePlay className='text-white text-5xl flex cursor-pointer' />
                                    Play Video
                                </div>
                            </div>
                            <div className='flex'>
                                <div className='flex cursor-pointer items-center text-white gap-5'>
                                    <img src="https://sprays-workdo.myshopify.com/cdn/shop/files/sev-1.png?v=1700130193" alt="" />
                                    <div>
                                        <b>Finished products</b>
                                        <p className='text-sm'>products and gift wrapping</p>
                                    </div>
                                </div>
                                <div className='flex cursor-pointer items-center text-white gap-5'>
                                    <img className='ml-5' src="https://sprays-workdo.myshopify.com/cdn/shop/files/sev-2.png?v=1700130194" alt="" />
                                    <div>
                                        <b>Large and frequent</b>
                                        <p className='text-sm'>promotions with numerous discounts</p>
                                    </div>
                                </div>

                                <div className='flex cursor-pointer items-center text-white gap-5'>
                                    <img className='ml-5' src="https://sprays-workdo.myshopify.com/cdn/shop/files/sev-3.png?v=1700130194" alt="" />
                                    <div>
                                        <b>Free shipping</b>
                                        <p className='text-sm'>on any order from $ 150</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <PerfumeSlider />
                        </div>
                    </div>
                </div>
            </div>

            <div className='flex'>
                <div>
                    <img className='h-50 w-30' src="https://sprays-workdo.myshopify.com/cdn/shop/files/cs.png?v=1700131662" alt="" />
                </div>
                <div className='mt-12'>
                    <span className='mb-2'>Spray</span>
                    <h2 className='text-5xl mb-5 font-bold w-[70%]'>The Science Behind Spray Dynamics</h2>
                    <p className='w-135 text-sm'>In agriculture, the use of spraying technology revolutionizes crop management. Farmers employ specialized equipment to disperse pesticides, fertilizers, or herbicides across fields.</p>
                    <div className='flex gap-3 mt-3'>
                        <Link to='/mensfragrances'>
                            <button className='text-white bg-black border cursor-pointer font-semibold rounded-4xl flex items-center p-2 gap-2 hover:bg-white hover:text-black'>Unisex Scent <MdOutlineShoppingBag /></button></Link>
                        <Link to='/signatureperfumes'>
                            <button className='text-white bg-black border cursor-pointer font-semibold rounded-4xl flex items-center p-2 gap-2 hover:bg-white hover:text-black'>Diamond Scent <MdOutlineShoppingBag /></button></Link>
                    </div>
                </div>
                <div className='mt-5'>
                    <img className='h-60' src="https://sprays-workdo.myshopify.com/cdn/shop/files/chocolate2.png?v=1700131874" alt="" />
                    <div>
                        <p className='mb-5 text-sm w-100'>This precise application method ensures targeted coverage, safeguarding crops from pests, promoting growth, and maximizing yields.</p>
                        <b className='cursor-pointer'>Show More</b>
                    </div>
                </div>
            </div>

            <div className='w-[87%] mx-auto px-3'>
                <h2 className='text-3xl mt-10 font-bold w-[60%]'>Transforming Surfaces with Spray Mastery</h2>
            </div>

            <div className='relative h-50'>
                <ProductList />
            </div>

            <div className=''>
                <div className='bg-[url("https://sprays-workdo.myshopify.com/cdn/shop/files/bg2.png?v=1700132466")] pt-24 bg-cover bg-center h-[600px] w-full'>
                    <div className='pt-24'>
                        <div className='text-center pt-24 w-130  mx-auto'>
                            <span className='text-white'>Sprays</span>
                            <h2 className='text-white text-5xl pt-3 font-bold'>The Science and Art of Sprays</h2>
                            <p className='text-white pt-8 text-sm'>Sprays, in their essence, are a versatile form of dispersing liquid, gas, or fine particles in the atmosphere or onto a surface.</p>
                            <div className='flex items-center justify-center text-white gap-3 mt-5'>
                                <LuCirclePlay className='text-white text-5xl flex cursor-pointer' />
                                Play Video
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='flex items-center justify-between mt-10 px-3 w-[85%] mx-auto'>
                <div>
                    <h3 className='text-4xl w-80'>
                        <b>Exploring the </b>
                        Versatility of Sprays
                    </h3>
                </div>
                <div className='flex gap-3'>
                    <button onClick={() => setPerfumes("Fragrances")} className={`flex border cursor-pointer font-semibold items-center p-2 gap-2 rounded-4xl ${perfumes == "Fragrances" ? "bg-white text-black border" : "bg-black text-white"}`}>Fragrances <MdOutlineShoppingBag /></button>

                    <button onClick={() => setPerfumes("Unisex")} className={`flex border cursor-pointer font-semibold items-center p-2  gap-2 rounded-4xl hover:bg-white hover:text-black ${perfumes == "Unisex" ? "bg-white text-black border" : "bg-black text-white"}`}>Unisex Perfume <MdOutlineShoppingBag /></button>

                    <button onClick={() => setPerfumes("Solid")} className={`flex border cursor-pointer font-semibold items-center p-2  gap-2 rounded-4xl hover:bg-white hover:text-black ${perfumes == "Solid" ? "bg-white text-black border" : "bg-black text-white"}`}>Solid Perfume <MdOutlineShoppingBag /></button>
                </div>
            </div>

            <div className=' w-[87%] mx-auto'>
                {perfumes == "Fragrances" && <ProductCard />}
                {perfumes == "Unisex" && <UnisexCard />}
                {perfumes == "Solid" && <Card />}
            </div>


            <div className='mt-10 flex w-[87%] mx-auto px-3 gap-10'>
                <div className='bg-[url("https://sprays-workdo.myshopify.com/cdn/shop/files/card-img-1.png?v=1700133774")] bg-cover bg-center border w-145 h-65 rounded-2xl'>
                    <div className='p-5'>
                        <h4 className='text-white font-bold text-xl'>Unisex</h4>
                        <p className='text-white pt-5 w-65 text-sm'>On an everyday level, household products such as air fresheners, cleaners, and personal care items often utilize spray.</p>
                        <Link to='/productpage'>
                            <button className='flex border cursor-pointer mt-16 font-semibold items-center p-2 bg-white text-black gap-2 rounded-4xl hover:text-white hover:bg-[rgba(0,0,0,0.1)]'>Check More Products<GoArrowRight /></button>
                        z</Link>
                    </div>
                </div>

                <div className='flex gap-5' >
                    <Unisexcards />
                </div>
            </div>

            <div className='flex w-[87%] mx-auto'>
                <div className='mt-10 px-3 gap-10'>
                    <h3 className='text-3xl font-bold w-110'>Unique perfumes for women and men</h3>
                    <p className='mt-3 w-100 text-sm'>The applications of sprays span a wide spectrum, catering to industrial, artistic, medicinal, and everyday needs.</p>
                    <div className='flex mt-3 gap-3'>
                        <button className='flex border cursor-pointer w-30 justify-center font-semibold items-center p-2  text-black  gap-2 rounded-4xl hover:bg-black hover:text-white'>Unisex</button>
                        <button className='flex border cursor-pointer  w-30 justify-center font-semibold items-center p-2  text-black  gap-2 rounded-4xl hover:bg-black hover:text-white'>Men</button>
                    </div>
                    <Link to='/productpage'>
                        <button className='flex cursor-pointer border mt-5 bg-black text-white font-semibold items-center p-2  gap-2 rounded-4xl hover:bg-white hover:text-black'>Check More Products<GoArrowRight /></button>
                    </Link>
                </div>

                <div className='flex gap-5 ml-30'>
                    <Homesilder />
                </div>

            </div>

            <div className='flex mt-15 items-center justify-center'>
                <div className=''>
                    <h4 className='w-90 text-2xl '><b>Power, and Practicality </b> Manufacturing Processes</h4>
                    <p className='w-85 mt-5 text-sm'>Sprays, in their multifaceted forms, represent a diverse range of applications across industries, sciences, arts, and daily life.</p>
                    <Link to="/productpage">
                        <button className='flex cursor-pointer border mt-5 bg-black text-white font-semibold items-center p-2 gap-2 rounded-4xl hover:bg-white hover:text-black'>Check More Products<MdOutlineShoppingBag /></button>
                    </Link>
                </div>
                <div className='flex'>
                    <img className='h-70' src="https://sprays-workdo.myshopify.com/cdn/shop/files/chocolate4.png?v=1700135785" alt="" />
                </div>
                <div className='mt-15 pl-10'>
                    <h4 className='w-90 text-2xl'><b>The Artistry of Atomization</b> Diving into Spray</h4>
                    <p className='w-85 mt-5 text-sm'>The Artistry of Atomization: Diving into Spray Techniques</p>
                    <Link to='/productpage'>
                        <button className='flex cursor-pointer border mt-5 bg-black text-white font-semibold items-center p-2 gap-2 rounded-4xl hover:bg-white hover:text-black'>Check More Products<MdOutlineShoppingBag /></button>
                    </Link>
                </div>
            </div>

            <div className='flex justify-center w-320'>
                <div className='text-center pt-24 w-160  mx-auto'>
                    <h2 className='text-black text-5xl pt-3'><b>Subscribe newsletter and </b> get -20% off</h2>
                    <p className='text-black pt-8 text-sm'>Sprays play a crucial role in manufacturing, from cooling systems in industrial machinery to lubrication processes and the creation of various products.</p>
                    <EmailInput />
                </div>
            </div>

            <div>
                <div className='text-center pt-24 w-150  mx-auto'>
                    <h2 className='text-black text-4xl pt-3 w-150 font-bold'>Revolutionizing Innovation and Practicality</h2>
                    <p className='text-black pt-5 text-sm'>From creating backgrounds in mixed media artworks to achieving unique patterns in abstract paintings, sprays offer a modern twist to artistic expression.</p>
                </div>
                <div>
                    <CardList />
                </div>
            </div>

            <div className='w-[87%] mx-auto'>
                <div>
                    <h2 className='font-bold text-5xl'>Testimonials</h2>
                </div>
                <div className='w-300 mx-auto mt-10'>
                    <TestimonialSlider />
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>

    )
}

export default Home
