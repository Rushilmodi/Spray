import React from 'react'
import Navbar from '../Navbar'
import { SlArrowLeftCircle } from 'react-icons/sl'
import { Link } from 'react-router-dom'
import { HiArrowLongRight } from 'react-icons/hi2'
import Footer from '../Footer'

const Createaccount = () => {
    return (
        <div>
            <Navbar />

            <div className='pt-50'>
                <Link to="/loginpage" className='flex items-center justify-center gap-2'>
                    <SlArrowLeftCircle className='text-3xl' />
                    <span>Back to home</span>
                </Link>

                <div className='py-5'>
                    <h2 className='text-5xl text-center font-bold'>Create account</h2>
                </div>

                <div className='flex justify-center'>
                    <form className='border border-gray-300 rounded-2xl w-160'>
                        <h2 className='p-5 text-xl border-b border-gray-300'>Your <span className='font-bold'>Personal Details</span></h2>
                        <div className='p-4 flex gap-5'>
                            <div>
                                <h2 className='font-semibold'>First Name*:</h2>
                                <input className='border border-gray-300 text-sm rounded-xl p-3 w-70 mt-2' type="text" placeholder='First Name' />
                            </div>
                            <div>
                                <h2 className='font-semibold'>Last Name*:</h2>
                                <input className='border border-gray-300 text-sm rounded-xl p-3 w-70 mt-2' type="text" placeholder='Last Name' />
                            </div>
                        </div>
                        <div className='p-3 border-b border-gray-300'>
                            <h2 className='font-semibold'>E-mail*:</h2>
                            <input className='border border-gray-300 text-sm rounded-xl p-3 w-145 mt-2' type="email" placeholder='Email' />
                        </div>

                        <div>
                            <h2 className='p-3 text-xl'>Your <b>Password</b></h2>
                            <div className='p-3 border-b border-gray-300'>
                                <h2 className='font-semibold'>Password*:</h2>
                                <input className='border border-gray-300 text-sm rounded-xl p-3 w-145 mt-2' type="password" placeholder='Password' />
                            </div>
                        </div>

                        <div className='p-4 flex justify-end'>
                             <button className='flex w-40 cursor-pointer justify-center hover:bg-white hover:text-black hover:border p-2 rounded-4xl gap-2 items-center bg-black text-white text-sm font-bold'>Create <HiArrowLongRight className='text-xl' /></button>
                        </div>
                    </form>
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Createaccount
