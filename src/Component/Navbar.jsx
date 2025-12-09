import React, { useState } from 'react'
import { TbUserSquareRounded } from "react-icons/tb";
import { FiShoppingCart } from "react-icons/fi";
import { CiUser } from "react-icons/ci";
import { Link } from "react-router-dom";
import LanguageCurrencyDropdown from './LanguageCurrencyDropdown';
import { IoClose } from 'react-icons/io5';
import { MdAddShoppingCart } from 'react-icons/md';
import { FaShoppingCart } from 'react-icons/fa';
import { LuMoveLeft } from 'react-icons/lu';

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='bg-black fixed w-full z-50'>
            <div className='w-[87%] mx-auto'>
                <div className='flex justify-between border-b border-amber-50'>
                    <div className='text-white flex font-semibold p-5'>
                        <span>Monday-Friday 8:00AM-9:00PM</span>
                    </div>
                    <div className='flex items-center'>
                        <LanguageCurrencyDropdown />
                        <ul className='text-white font-semibold flex gap-4 p-5 '>
                            <Link to='/faqs'>
                                Faq
                            </Link>
                            <Link to='/aboutus'>
                                About Us
                            </Link>
                        </ul>
                    </div>
                </div>

                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-5'>
                        <div className='p-5 border-r-amber-50 border-r cursor-pointer'>
                            <Link to='/'>
                                <img className='w-30' src="https://sprays-workdo.myshopify.com/cdn/shop/files/sprays_-2_100x.png?v=1700128236" alt="" /></Link>
                        </div>
                        <div className='group relative'>
                            <span className='text-white hover:underline cursor-pointer'>All Categories
                            </span>
                            <div className='hidden group-hover:flex absolute cursor-pointer -left-70 justify-around  rounded-xl text-white bg-black w-350'>
                                <div>
                                    <ul className='flex flex-col gap-2 p-5'>
                                        <li className='font-bold'>Universal Fragrances</li>
                                        <Link to='/product-details' className='text-sm'>Cassili Eau De Parfum</Link>
                                        <Link to='/delina' className='text-sm'>Delina La Rosee Eau De Parfum</Link>
                                        <Link to='/delinaeau' className='text-sm'>Delina Eau De Parfum
                                        </Link>
                                        <Link to='/pegasuseau' className='text-sm'>Pegasus Eau De Parfum
                                        </Link>
                                        <Link to='/orianaeau' className='text-sm'>Oriana Eau De Parfum
                                        </Link>
                                    </ul>
                                </div>

                                <div>
                                    <ul className='flex flex-col gap-2 p-5'>
                                        <li className='font-bold'>Signature Perfumes</li>
                                        <Link to='/althaireau' className='text-sm'>Althair Eau De Parfum
                                        </Link>
                                        <Link to='/carlisleeau' className='text-sm'>Carlisle Eau De Parfum</Link>
                                        <Link to='/greenley' className='text-sm'>Greenley Eau De Parfum
                                        </Link>
                                        <Link to='/herod' className='text-sm'>Herod Eau De parfum
                                        </Link>
                                    </ul>
                                </div>

                                <div>
                                    <ul className='flex flex-col gap-2 p-5'>
                                        <li className='font-bold'>Unisex Perfume</li>
                                        <Link to='/colognearabic' className='text-sm'>Cologne Arabic Air</Link>
                                        <Link to='/colognegripped' className='text-sm'>Cologne Gripped Rose</Link>
                                        <Link to='/colognesapphire' className='text-sm'>Cologne Sapphire Sea</Link>
                                        <Link to='/colognetotheraces' className='text-sm'>Cologne To The Races</Link>
                                    </ul>
                                </div>

                                <Link to='/' >
                                    <img className='w-80' src="https://sprays-workdo.myshopify.com/cdn/shop/files/product-img-1.png?v=1700128395" alt="" />
                                </Link>
                            </div>
                        </div>

                        <div className='group relative'>
                            <span className='text-white hover:underline cursor-pointer'>Pages</span>
                            <div className='hidden  group-hover:flex absolute rounded-xl text-white bg-black w-50'>
                                <div className='p-5'>
                                    <ul className='flex flex-col gap-2 cursor-pointer'>
                                        <Link to='/contactus' className='p-1 text-sm'>Contact</Link>
                                        <Link to='/aboutus' className='p-1 text-sm'>About us</Link>
                                        <Link to='/faqs' className='p-1 text-sm'>Faqs</Link>
                                        <Link to='/privacypolicy' className='p-1 text-sm'>privacy policy</Link>
                                        <Link to='/shippingpolicy' className='p-1 text-sm'>Shipping & Policy</Link>
                                        <Link to='/termsconditions' className='p-1 text-sm'>Terms & Conditions</Link>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className='group relative'>
                            <span className='text-white hover:underline cursor-pointer'>Collections</span>
                            <div className='hidden  group-hover:flex absolute -left-119 justify-around rounded-xl text-white bg-black w-350'>
                                <div className='flex gap-20 p-7 cursor-pointer'>
                                    <div>
                                        <Link to='/signatureperfumes'>
                                            <img className='w-55 rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/bottle-that-has-word-message-it_1.jpg?v=1737625387" alt="" />
                                            <h2 className='text-center pt-2'>Signature Perfumes</h2>
                                        </Link>
                                    </div>

                                    <div>
                                        <Link to='/unisexperfume'>
                                            <img className='w-55 rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/aloe-vera-leaves-with-beauty-cream-bottle_1.jpg?v=1737625387" alt="" />
                                            <h2 className='text-center pt-2'>Unisex Perfume</h2>
                                        </Link>
                                    </div>

                                    <div>
                                        <Link to='/mensfragrances'>
                                            <img className='w-55 rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/skin-care-product-grass_1.jpg?v=1737625387" alt="" />
                                            <h2 className='text-center pt-2'>Men’s Fragrances</h2>
                                        </Link>
                                    </div>

                                    <div>
                                        <Link to='/universalfragrances'>
                                            <img className='w-55 rounded-2xl' src="https://sprays-workdo.myshopify.com/cdn/shop/files/front-view-argan-product-assortment_1.jpg?v=1737625387" alt="" />
                                            <h2 className='text-center pt-2'>Universal Fragrances</h2>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='group relative'>
                            <span className='text-white hover:underline cursor-pointer'>Blog</span>
                            <div className='hidden  group-hover:flex absolute justify-around text-white rounded-xl bg-black w-40'>
                                <div>
                                    <ul className='flex flex-col gap-2 p-5 cursor-pointer'>
                                        <Link to='/blogpage' className='text-sm'>Blog page</Link>
                                        <Link to='/articlepage' className='text-sm'>Article page</Link>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className='text-white relative items-center flex gap-3 cursor-pointer'>
                        <Link onClick={() => setOpen(!open)}>
                            <CiUser className='text-4xl p-2 bg-white text-black rounded-3xl' />
                        </Link>
                        {open && (
                            <div className='absolute justify-center  flex flex-col p-4 right-10 top-12 w-40 h-30 rounded text-black bg-white text-sm font-semibold'>
                                <Link to='/loginpage'>Log in</Link>
                                <Link to='/createaccount' className='py-1'>Create Account</Link>
                                <Link to='/wishlist' className='py-1'>Wishlist</Link>
                                <Link to='/compare' className='py-1'>Compare</Link>
                            </div>

                        )}
                        <div className='relative'>
                            <button onClick={() => setIsOpen(true)} className='border-amber-50 border cursor-pointer rounded-4xl p-2 items-center w-25 justify-center gap-3 flex text-[20px]'><FiShoppingCart />
                                <span className='text-sm font-semibold'>$0.00</span>
                            </button>
                            {isOpen && (
                                <div className="fixed top-0 right-0 w-[400px] h-full bg-white shadow-lg z-50  transition-transform">
                                    <div className="">

                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="text-4xl absolute -left-7  cursor-pointer"
                                        >
                                            <IoClose />
                                        </button>
                                    </div>

                                    <div className='flex items-center justify-between px-5 py-4 bg-black'>
                                        <h2 className="text-xl text-white font-semibold">My Cart</h2>
                                        <span className='text-white font-semibold'>ITEMS</span>
                                    </div>

                                    <div className="flex flex-col items-center justify-center h-[80%]">

                                        <FaShoppingCart className='text-7xl text-black' />

                                        <p className="text-black font-bold text-xl mb-4">
                                            Your cart is empty
                                        </p>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="bg-black text-white text-sm font-bold px-4 py-2 rounded-full"
                                        >
                                            <Link to='/productpage'>
                                                <div className='flex items-center gap-2'>
                                                    <LuMoveLeft />
                                                    <span className='cursor-pointer'>Continue Shopping</span>
                                                </div>
                                            </Link>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Navbar;
