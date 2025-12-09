import React from 'react'
import { AiOutlineEye } from 'react-icons/ai'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { IoMdHeartEmpty } from 'react-icons/io'
import { MdCompareArrows, MdOutlineHorizontalRule, MdOutlineShoppingBag } from 'react-icons/md'
import { Link } from 'react-router-dom'

const Signaturecards = () => {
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
                                        <input className='cursor-pointer' type="checkbox" /> Rihanna (5)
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
                                        <input className='cursor-pointer' type="checkbox" /> 50ml (2)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 60ml (2)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 75ml (3)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 80ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 85ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 100ml (1)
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
                                        <input className='cursor-pointer' type="checkbox" /> New (3)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-10'>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/pegasuseau'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_25130907-77db-42f8-914b-caebe6ddf9ce_600x600.png?v=1700113125"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_bdea8612-3d08-4f82-ba03-3541ab67020d_600x600.png?v=1700113123"
                                            alt="Hover"
                                            className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                    <span>Rihanna</span>
                                    <h2 className='text-xl'>Pegasus Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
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
                                <div className='flex items-center pt-4 gap-4'>
                                    <div className='flex flex-col  text-sm '>
                                        <span className='font-semibold'>$31.00AUD</span>
                                        <del className='text-gray-400'>$39.00AUD</del>
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/herod'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_9fb478e8-5bf8-47b2-8632-27e5c0519a52_199x181.png?v=1700112945"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_0fd5c05a-db0a-46e5-a4a4-f43e86a179c1_199x181.png?v=1700112944"
                                            alt="Hover"
                                            className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                    <span>Rihanna</span>
                                    <h2 className='text-xl '>Herod Eau De parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">80ml</option>
                                        <option value="number">100ml</option>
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
                                    <div className='flex flex-col  '>
                                        <span className='font-semibold'>$16.00AUD</span>
                                        {/* <del className='text-gray-400'>$39.00AUD</del> */}
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>


                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/greenley'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_f89b722a-1739-4b59-9ff9-fbc612c7ab3b_199x181.png?v=1700112789"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_9f32f89b-6c0a-431c-8219-f977cd60e07d_199x181.png?v=1700112789"
                                            alt="Hover"
                                            className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                    <span>Rihanna</span>
                                    <h2 className='text-xl '>Greenley Eau  De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">50ml</option>
                                        <option value="number">75ml</option>
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaRegStar />
                                    <FaRegStar />
                                </div>
                                <div className='flex pt-4 items-center gap-4'>
                                    <div className='flex flex-col'>
                                        <span className='font-semibold text-sm'>$31.00 AUD</span>
                                        <del className='text-gray-400'>$39.00AUD</del>
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>


                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/carlisleeau'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_6797f7be-438d-42cd-b925-e1765472a361_199x181.png?v=1700112624"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_50fcc03a-35ee-4f2d-ad66-b04bea0659d1_199x181.png?v=1700112624"
                                            alt="Hover"
                                            className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                    <span>Rihanna</span>
                                    <h2 className='text-xl'>Carlisle Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">60ml</option>
                                        <option value="number">75ml</option>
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
                                        <span className='font-semibold text-sm'>$39.00 AUD</span>
                                        {/* <del className='text-gray-400'>$39.00AUD</del> */}
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>

                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/althaireau'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_a7608a96-770b-4702-bfbb-a8086da3cf12_199x181.png?v=1700112436"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_58fb376a-3871-47ea-9f91-439c0b1f556f_199x181.png?v=1700112436"
                                            alt="Hover"
                                            className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                    <span>Rihanna</span>
                                    <h2 className='text-xl '>Althair Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">75ml</option>
                                        <option value="number">85ml</option>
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

export default Signaturecards
