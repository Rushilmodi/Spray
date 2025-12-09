import React from 'react'
import { AiOutlineEye } from 'react-icons/ai'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { IoMdHeartEmpty } from 'react-icons/io'
import { MdCompareArrows, MdOutlineHorizontalRule, MdOutlineShoppingBag } from 'react-icons/md'
import { Link } from 'react-router-dom'

const Mensfragrancescards = () => {
    return (
        <div>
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
                                            <input className='cursor-pointer' type="checkbox" /> In stock (4)
                                        </label>
                                        <label className='py-2'>
                                            <input className='cursor-pointer' type="checkbox" /> Out of stock (2)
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
                                            <input className='cursor-pointer' type="checkbox" /> Creed (5)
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
                                            <input className='cursor-pointer' type="checkbox" /> 50ml (1)
                                        </label>
                                        <label className='py-1'>
                                            <input className='cursor-pointer' type="checkbox" /> 60ml (1)
                                        </label>
                                        <label className='py-1'>
                                            <input className='cursor-pointer' type="checkbox" /> 75ml (2)
                                        </label>
                                        <label className='py-1'>
                                            <input className='cursor-pointer' type="checkbox" /> 80ml (2)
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
                                            <input className='cursor-pointer' type="checkbox" /> New (2)
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='flex flex-wrap gap-10'>

                            <div className='mt-5'>
                                <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                    <div className="relative w-60 h-50 overflow-hidden ">
                                        <Link to='/vikingspicy'>
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_bc2b8724-8659-47d2-8163-464e8d1d034f_199x181.png?v=1700112234"
                                                alt="Default"
                                                className="absolute  w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                            />
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_123c6505-f45e-477c-bb7c-5ae385264594_199x181.png?v=1700112234"
                                                alt="Hover"
                                                className="absolute top-5  w-40 left-9  object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                        <span>Creed</span>
                                        <h2 className='text-xl '>Viking Spicy, Fougère</h2>
                                    </div>
                                    <div className='pt-3'>
                                        Weight:
                                        <select className='border rounded-xl w-40 p-1 ml-2'>
                                            <option value="number">50ml</option>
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
                                        <div className='flex flex-col text-sm'>
                                            <span className='font-semibold'>$24.00 AUD</span>
                                            <del className='text-gray-400'>$39.00AUD</del>
                                        </div>
                                        <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                    </div>
                                </div>
                            </div>

                            <div className='mt-5'>
                                <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                    <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                        <Link to='/silvermountain'>
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_4541aed2-7d9f-486a-a05c-644c056533b7_199x181.png?v=1700111957"
                                                alt="Default"
                                                className="absolute  w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                            />
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_318594d5-0eb1-406d-a13b-313d04f21b44_199x181.png?v=1700111957"
                                                alt="Hover"
                                                className="absolute top-5 left-9  w-40  object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                        <span>Creed</span>
                                        <h2 className='text-xl '>Silver Mountain Water...</h2>
                                    </div>
                                    <div className='pt-3'>
                                        Weight:
                                        <select className='border rounded-xl w-40 p-1 ml-2'>
                                            <option value="number">75ml</option>
                                            {/* <option value="number">100ml</option> */}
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
                                        <Link to='/millesimemperial'>
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_dbd2b976-c98e-4d44-914c-34ad5f0d9625_199x181.png?v=1700111848"
                                                alt="Default"
                                                className="absolute  w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                            />
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_cb30cfa2-4dc3-4a35-86fa-23e73efcb4b5_199x181.png?v=1700111848"
                                                alt="Hover"
                                                className="absolute top-5 left-9  w-40   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                        <span>Creed</span>
                                        <h2 className='text-xl '>Millésime Impérial Flora...</h2>
                                    </div>
                                    <div className='pt-3'>
                                        Weight:
                                        <select className='border rounded-xl w-40 p-1 ml-2'>
                                            <option value="number">100ml</option>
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
                                    <div className='flex pt-4 items-center gap-4'>
                                        <div className='flex flex-col'>
                                            <span className='font-semibold text-sm'>$24.00 AUD</span>
                                            <del className='text-gray-400'>$31.00AUD</del>
                                        </div>
                                        <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                    </div>
                                </div>
                            </div>


                            <div className=''>
                                <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                    <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                        <Link to="/aventuswoody">
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_3c91c604-3ae4-4ffb-9e99-743fb59941b9_199x181.png?v=1700111742"
                                                alt="Default"
                                                className="absolute w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                            />
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_b599217d-4f5a-4410-8c74-d3876c916e14_199x181.png?v=1700111742"
                                                alt="Hover"
                                                className="absolute top-5 left-9  w-40   object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                                        <button className='flex border font-semibold items-center p-2 bg-black text-white gap-2 rounded-4xl hover:bg-white hover:text-black' >Add to Cart<MdOutlineShoppingBag /></button>
                                    </div>
                                </div>
                            </div>

                            <div className=''>
                                <div className='border bg-white rounded-2xl w-64 pl-3 h-[400px]'>
                                    <div className="relative w-60 h-50 overflow-hidden rounded-xl">
                                        <Link to="/absoluaventus">
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/1_199x181.png?v=1700111288"
                                                alt="Default"
                                                className="absolute w-50 object-cover transition-opacity duration-500 hover:opacity-0"
                                            />
                                            <img
                                                src="https://sprays-workdo.myshopify.com/cdn/shop/files/2_199x181.png?v=1700111288"
                                                alt="Hover"
                                                className="absolute top-5 left-9 w-40  object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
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
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Mensfragrancescards
