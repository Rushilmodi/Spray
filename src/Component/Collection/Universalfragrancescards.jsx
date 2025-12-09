import React from 'react'
import { AiOutlineEye } from 'react-icons/ai'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { IoMdHeartEmpty } from 'react-icons/io'
import { MdCompareArrows, MdOutlineHorizontalRule, MdOutlineShoppingBag } from 'react-icons/md'
import { Link } from 'react-router-dom'

const Universalfragrancescards = () => {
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
                                        <input className='cursor-pointer' type="checkbox" />  Swiss (5)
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
                                        <input className='cursor-pointer' type="checkbox" /> 50ml (3)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 60ml (3)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 80ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" />  90ml (2)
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
                                        <input className='cursor-pointer' type="checkbox" /> New (2)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-10'>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/valayaeau'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_9a6876b2-beae-4ed4-af95-1331900080eb_600x600.png?v=1700117105"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_b73caffe-8acf-46f9-a49d-228b958e2609_600x600.png?v=1700117105"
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
                                    <span>Swiss</span>
                                    <h2 className='text-xl'>Valaya Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">60ml</option>
                                        <option value="number">80ml</option>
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
                                        <span className='font-semibold'>$31.00 AUD</span>
                                        {/* <del className='text-gray-400'>$47.00AUD</del> */}
                                    </div>
                                    <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/orianaeau'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_540a9dd3-b974-41ff-8346-0dc24fac402d_600x600.png?v=1700116930"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_5d7f7c06-056c-4471-b62f-78fdb174ffe7_600x600.png?v=1700116930"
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
                                    <span>Swiss</span>
                                    <h2 className='text-xl'>Oriana Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">90ml</option>
                                        {/* <option value="number">95ml</option> */}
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


                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <Link to='/delina'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_5087c1d9-362a-420a-a8d0-e2fa35f0b92b_600x600.png?v=1700116770"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_6e9dd3e5-441e-47db-9286-6b14dc374a56_600x600.png?v=1700116770"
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
                                    <span>Swiss</span>
                                    <h2 className='text-xl'>Delina La Rosee Eau De...</h2>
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
                                    <Link to='/delinaeau'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_21f660e3-1728-4283-bcfc-4046cfcb730a_600x600.png?v=1700116630"
                                            alt="Default"
                                            className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_3cdf2f99-79de-45fc-ab04-26fbb0fa4a39_600x600.png?v=1700116630"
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
                                    <span>Swiss</span>
                                    <h2 className='text-xl'>Delina Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">90ml</option>
                                        <option value="number">50ml</option>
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
                                    <Link to='/product-details'>
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_9d224ff4-a370-4724-8cc0-394d4af127a3_199x181.png?v=1700116401"
                                            alt="Default"
                                            className="absolute w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                        />
                                        <img
                                            src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_f25452af-a33b-4e4a-bbe5-21cfde871ef0_199x181.png?v=1700116401"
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
                                    <span>Swiss</span>
                                    <h2 className='text-xl '>Cassili Eau De Parfum</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">100ml</option>
                                        {/* <option value="number">85ml</option> */}
                                    </select>
                                </div>
                                <div className='flex pt-3'>
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                </div>
                                <div className='flex items-center pt-4 gap-4'>
                                    <div className='flex flex-col '>
                                        <span className='font-semibold text-sm'>$31.00 AUD</span>
                                        <del className='text-gray-400'>$47.00AUD</del>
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

export default Universalfragrancescards
