import React from 'react'
import { AiOutlineEye } from 'react-icons/ai'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { IoMdHeartEmpty } from 'react-icons/io'
import { MdCompareArrows, MdOutlineHorizontalRule, MdOutlineShoppingBag } from 'react-icons/md'
import { Link } from 'react-router-dom'

const Unisexcards = () => {
    return (
        <div>
            <div className='w-[85%] mx-auto'>
                <div className='border-b flex items-center gap-5'>
                    <h2 className='font-semibold text-2xl border-r py-5 w-[377px]'>Filters</h2>
                    <div className='font-semibold cursor-pointer flex pt-5 w-full justify-between'>
                        <span>Home /
                            Signature Perfumes</span>
                        <div className='flex gap-3 items-center'>
                            <span className='font-bold'>Sort by:</span>
                            <select className='cursor-pointer border p-1 rounded-xl'>
                                <option className='cursor-pointer text-sm'>Featured</option>
                                <option className='cursor-pointer text-sm'>Best selling</option>
                                <option className='cursor-pointer text-sm'>Alphabetically, A-Z</option>
                                <option className='cursor-pointer text-sm'>Alphabetically, Z-A</option>
                                <option className='cursor-pointer text-sm'>Price, low to high</option>
                                <option className='cursor-pointer text-sm'>Price, high to low</option>
                                <option className='cursor-pointer text-sm'>Date, old to new</option>
                                <option className='cursor-pointer text-sm'>Date, new to old</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className='flex gap-5'>
                    <div>
                        <div>
                            <div className='border-r w-[279px]'>
                                <div className='flex items-center justify-between'>
                                    <h2 className='font-bold py-5'>AVAILABILITY</h2>
                                    <MdOutlineHorizontalRule className='cursor-pointer' />

                                </div>
                                <div className='flex items-center justify-between'>
                                    <span>0 selected</span>
                                    <span className='pr-2 font-semibold cursor-pointer'>Reast</span>
                                </div>

                                <div className='py-3 flex-col flex border-b'>
                                    <label className='cursor-pointer'>
                                        <input className='cursor-pointer' type="checkbox" /> In stock (5)
                                    </label>
                                    <label className='py-2'>
                                        <input className='cursor-pointer' type="checkbox" /> Out of stock (1)
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className='border-r w-[279px]'>
                                <div className='flex items-center justify-between'>
                                    <h2 className='font-bold py-5'>MORE FILTERS</h2>
                                    <MdOutlineHorizontalRule className='cursor-pointer' />

                                </div>
                                <div className='flex items-center justify-between'>
                                    <span>0 selected</span>
                                    <span className='pr-2 font-semibold cursor-pointer'>Reast</span>
                                </div>

                                <div className='py-3 flex-col flex border-b'>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> scent (5)
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className='border-r w-[279px]'>
                                <div className='flex items-center justify-between'>
                                    <h2 className='font-bold py-5'>BRAND</h2>
                                    <MdOutlineHorizontalRule className='cursor-pointer' />

                                </div>
                                <div className='flex items-center justify-between'>
                                    <span>0 selected</span>
                                    <span className='pr-2 font-semibold cursor-pointer'>Reast</span>
                                </div>

                                <div className='py-3 flex-col flex border-b'>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" />  Arabic (5)
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className='border-r w-[279px]'>
                                <div className='flex items-center justify-between'>
                                    <h2 className='font-bold py-5'>WEIGHT</h2>
                                    <MdOutlineHorizontalRule className='cursor-pointer' />

                                </div>
                                <div className='flex items-center justify-between'>
                                    <span>0 selected</span>
                                    <span className='pr-2 font-semibold cursor-pointer'>Reast</span>
                                </div>

                                <div className='py-3 flex-col flex border-b'>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> 60ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 75ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 80ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" />  95ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 100ml (3)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 150ml (1)
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className='border-r w-[279px]'>
                                <div className='flex items-center justify-between'>
                                    <h2 className='font-bold py-5'>CUSTOM_LABEL</h2>
                                    <MdOutlineHorizontalRule className='cursor-pointer' />

                                </div>
                                <div className='flex items-center justify-between'>
                                    <span>0 selected</span>
                                    <span className='pr-2 font-semibold cursor-pointer'>Reast</span>
                                </div>

                                <div className='py-3 flex-col flex border-b'>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> New (4)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-10'>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to="/">
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_66310d0e-ae9b-4e57-ac4f-37dbe594ba95_199x181.png?v=1700115319"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_d4b60e26-1d9b-4251-b42a-e6f1b17aa127_199x181.png?v=1700115319"
                                            alt="Hover"
                                            className="absolute w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </Link>
                                    <div className='pt-2 -left-0 absolute'>
                                        <span className='border text-sm p-0.5 rounded-2xl '>18%</span>
                                    </div>

                                    <div className='pt-2 absolute right-5 '>
                                        <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                                        <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                                        <AiOutlineEye className='border rounded w-5  h-5' />
                                    </div>
                                </div>
                                <div>
                                    <span>Arabic</span>
                                    <h2 className='text-xl'>Dolce&Gabbana Eau De...</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">100ml</option>
                                        <option value="number">150ml</option>
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                </div>
                                <div className='flex items-center pt-4 gap-10'>
                                    <div className='flex flex-col text-sm'>
                                        <span className='font-semibold'>$24.00AUD</span>
                                        <del className='text-gray-400'>$47.00AUD</del>
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to="/colognetotheraces">
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_85f16b05-1187-4a35-978f-0edaa3cc84f9_199x181.png?v=1700115134"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_01ee1320-8362-48af-b5a5-b806a3494e8c_199x181.png?v=1700115134"
                                            alt="Hover"
                                            className="absolute w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </Link>
                                    <div className='pt-2 -left-0 absolute'>
                                        <span className='border text-sm p-0.5 rounded-2xl '>18%</span>
                                    </div>

                                    <div className='pt-2 absolute right-5 '>
                                        <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                                        <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                                        <AiOutlineEye className='border rounded w-5  h-5' />
                                    </div>
                                </div>
                                <div>
                                    <span>Arabic</span>
                                    <h2 className='text-xl '>Cologne To The Races</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">75ml</option>
                                        <option value="number">95ml</option>
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                </div>
                                <div className='flex items-center pt-4 gap-4'>
                                    <div className='flex flex-col '>
                                        <span className='font-semibold text-sm'>$31.00 AUD</span>
                                        {/* <del className='text-gray-400'>$39.00AUD</del> */}
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>


                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to="/colognesapphire">
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_5df8b6cd-d00e-42c6-b9fe-445ab98d2ba8_199x181.png?v=1700114919"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_fd7a60cf-b793-4089-948e-65c3101347df_199x181.png?v=1700114920"
                                            alt="Hover"
                                            className="absolute  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </Link>
                                    <div className='pt-2 -left-0 absolute'>
                                        <span className='border text-sm p-0.5 rounded-2xl '>18%</span>
                                    </div>

                                    <div className='pt-2 absolute right-5 '>
                                        <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                                        <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                                        <AiOutlineEye className='border rounded w-5  h-5' />
                                    </div>
                                </div>
                                <div>
                                    <span>Arabic</span>
                                    <h2 className='text-xl'>Cologne Sapphire Sea</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">100ml</option>
                                        {/* <option value="number">75ml</option> */}
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                </div>
                                <div className='flex items-center pt-4 gap-4'>
                                    <div className='flex flex-col '>
                                        <span className='font-semibold text-sm'>$31.00 AUD</span>
                                        <del className='text-gray-400 text-sm'>$39.00 AUD</del>
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>


                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to="/colognegripped">
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_33ca4840-53d7-4710-b5f1-41f531fc0a95_199x181.png?v=1700114747"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_c081675d-52c6-4643-b252-a2074e8c228d_199x181.png?v=1700114747"
                                            alt="Hover"
                                            className="absolute w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </Link>
                                    <div className='pt-2 -left-0 absolute'>
                                        <span className='border text-sm p-0.5 rounded-2xl '>18%</span>
                                    </div>

                                    <div className='pt-2 absolute right-5 '>
                                        <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                                        <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                                        <AiOutlineEye className='border rounded w-5  h-5' />
                                    </div>
                                </div>
                                <div>
                                    <span>Arabic</span>
                                    <h2 className='text-xl'>Cologne Gripped Rose</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">80ml</option>
                                        <option value="number">60ml</option>
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                </div>
                                <div className='flex items-center pt-4 gap-4'>
                                    <div className='flex flex-col'>
                                        <span className='font-semibold text-sm'>$50.00 AUD</span>
                                        {/* <del className='text-gray-400'>$39.00AUD</del> */}
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>

                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to="/colognearabic">
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_d2d78a26-cbfc-4523-a34f-8caae16d7d60_199x181.png?v=1700114486"
                                            alt="Default"
                                            className="absolute w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_fcdfa7d3-183b-40f8-a409-68e6ec449333_199x181.png?v=1700114486"
                                            alt="Hover"
                                            className="absolute   w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                        />
                                    </Link>
                                    <div className='pt-2 -left-0 absolute'>
                                        <span className='border text-sm p-0.5 rounded-2xl '>18%</span>
                                    </div>

                                    <div className='pt-2 absolute right-5 '>
                                        <IoMdHeartEmpty className='border rounded w-5 h-5 ' />
                                        <MdCompareArrows className='border rounded my-2 w-5  h-5' />
                                        <AiOutlineEye className='border rounded w-5  h-5' />
                                    </div>
                                </div>
                                <div>
                                    <span>Arabic</span>
                                    <h2 className='text-xl '>Cologne Arabic Air</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">100ml</option>
                                        {/* <option value="number">85ml</option> */}
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                </div>
                                <div className='flex items-center pt-4 gap-4'>
                                    <div className='flex flex-col '>
                                        <span className='font-semibold text-sm'>$31.00 AUD</span>
                                        <del className='text-gray-400'>$39.00AUD</del>
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Unisexcards
