import React from 'react'
import Navbar from '../Navbar'
import { HiArrowLongRight } from 'react-icons/hi2'
import Footer from '../Footer'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Loginpage = () => {
    const navigate = useNavigate();
    return (
        <div>
            <Navbar />
            <div>
                <div className='pt-40 text-center'>
                    <h2 className='font-semibold text-5xl'>Already Registered?</h2>
                </div>

                <div className='flex justify-center pt-10'>
                    <form className='border border-gray-300 w-155 rounded-xl'>
                        <div className=''>
                            <h2 className='font-semibold p-4 text-xl border-b border-gray-300'>Already Registered?</h2>
                            <div className='mt-5'>
                                <span className='p-4'>I am a returning customer</span>
                                <div className='p-4 flex gap-5 border-b border-gray-300'>
                                    <div>
                                        <h2 className='font-semibold'>E-mail*:</h2>
                                        <input className='border border-gray-300 text-sm rounded-xl p-3 w-70 mt-2' type="email" placeholder='Email' />
                                    </div>
                                    <div>
                                        <h2 className='font-semibold'>Password*:</h2>
                                        <input className='border border-gray-300 text-sm rounded-xl p-3 w-70 mt-2' type="Password" placeholder='Password' />
                                    </div>
                                </div>
                            </div>

                            <div className='flex p-4 items-center justify-end gap-2 border-b border-gray-300'>
                                <Link to="/forgotpassword" className='text-sm text-red-600 cursor-pointer underline'>Forgot Password?</Link>
                                <button className='flex w-40 cursor-pointer justify-center hover:bg-white hover:text-black hover:border p-2 rounded-4xl gap-2 items-center bg-black text-white text-sm font-bold'>Login <HiArrowLongRight className='text-xl' /></button>
                            </div>

                            <div className='flex items-center gap-3 justify-center p-5'>
                                <span className='text-sm'>If you dont have account</span>
                                <button onClick={() => navigate("/createaccount")} className='flex w-25 cursor-pointer justify-center hover:bg-white hover:text-black hover:border p-2 rounded-4xl gap-2 items-center bg-black text-white text-sm font-bold'>Register <HiArrowLongRight className='text-xl' /></button>
                            </div>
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

export default Loginpage
