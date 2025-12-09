import React from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { MdOutlineHorizontalRule, MdOutlineShoppingBag } from 'react-icons/md'

const Productspagescards = () => {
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
                                        <input className='cursor-pointer' type="checkbox" /> In stock (24)
                                    </label>
                                    <label className='py-2'>
                                        <input className='cursor-pointer' type="checkbox" /> Out of stock (6)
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
                                        <input className='cursor-pointer' type="checkbox" /> scent (25)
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
                                        <input className='cursor-pointer' type="checkbox" /> Arabic (5)
                                    </label>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> Creed (5)
                                    </label>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> Rihanna (10)
                                    </label>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> Sprays WorkDo (1)
                                    </label>
                                    <label>
                                        <input className='cursor-pointer' type="checkbox" /> Swiss (5)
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
                                        <input className='cursor-pointer' type="checkbox" /> 50ml (7)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 60ml (10)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 65ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 70ml (2)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 75ml (6)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 80ml (7)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 85ml (2)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 90ml (2)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 95ml (1)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 100ml (5)
                                    </label>
                                    <label className='py-1'>
                                        <input className='cursor-pointer' type="checkbox" /> 150ml (1)
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className='border-r h-[310px] w-[279px]'>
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
                                        <input className='cursor-pointer' type="checkbox" /> New (14)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-10'>

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <img
                                        src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_199x181.png?v=1700111288"
                                        alt="Default"
                                        className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                    />
                                    <img
                                        src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_199x181.png?v=1700111288"
                                        alt="Hover"
                                        className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                    />
                                </div>
                                <div>
                                    <span>Creed</span>
                                    <h2 className='text-xl '>Absolu Aventus Dry Woo...</h2>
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

                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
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


                        <div className='mt-5'>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                    <img
                                        src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_3c91c604-3ae4-4ffb-9e99-743fb59941b9_199x181.png?v=1700111742"
                                        alt="Default"
                                        className="absolute inset-0 w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                    />
                                    <img
                                        src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_b599217d-4f5a-4410-8c74-d3876c916e14_199x181.png?v=1700111742"
                                        alt="Hover"
                                        className="absolute inset-0  w-50   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                                    />
                                </div>
                                <div>
                                    <span>Creed</span>
                                    <h2 className='text-xl'>Aventus Woody, Fruity...</h2>
                                </div>
                                <div className='pt-3'>
                                    Weight:
                                    <select className='border rounded-xl w-40 p-1 ml-2'>
                                        <option value="number">80ml</option>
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
                                    <div className='flex flex-col'>
                                        <span className='font-semibold text-sm'>$16.00 AUD</span>
                                        {/* <del className='text-gray-400'>$39.00AUD</del> */}
                                    </div>
                                    <button className='flex border w-35 justify-center font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Sold Out<MdOutlineShoppingBag /></button>
                                </div>
                            </div>
                        </div>


                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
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

                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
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


                        <div className=''>
                            <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                <div className="relative w-60 h-50 overflow-hidden rounded-xl">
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
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Productspagescards
