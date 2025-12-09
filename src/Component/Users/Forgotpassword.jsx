import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'

const Forgotpassword = () => {
    return (
        <div>
            <Navbar />

            <div>
                <div className='pt-50 text-center'>
                    <h2 className='font-semibold text-5xl'>Reset your password</h2>
                </div>

                <div className='flex justify-center mt-10'>
                    <form className='border border-gray-300 w-140 rounded-xl'>
                        <h5 className='border-b border-gray-300 p-4 font-semibold'>We will send you an email to reset your password</h5>
                        <div className='py-5 p-4 border-b border-gray-300'>
                            <input className='border border-gray-300 w-110 rounded-xl p-3' type="email" placeholder='Email' />
                        </div>
                        <div className='py-5 p-4 flex gap-3'>
                            <button className='w-30 cursor-pointer justify-center hover:bg-white hover:text-black hover:border p-2 rounded-4xl gap-2 items-center bg-black text-white text-sm font-bold'>Submit</button>
                            <button className='w-30 cursor-pointer justify-center hover:bg-white hover:text-black hover:border p-2 rounded-4xl gap-2 items-center bg-black text-white text-sm font-bold'>Cancel</button>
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

export default Forgotpassword
