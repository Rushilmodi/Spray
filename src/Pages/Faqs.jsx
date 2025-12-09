import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'
import FaqAccordion from './FaqAccordion'

const Faqs = () => {
    return (
        <div>
            <div>
                <Navbar />
            </div>

            <div className='bg-black pt-35 h-100'>
                <div className='w-[85%] mx-auto'>
                    <h2 className='text-white pt-17 text-5xl font-semibold'>Faqs</h2>
                    <p className='text-white pt-5 w-110 text-sm'>People will always seek help and advice. They are unwilling to pick up the phone, walk into a store, or wait hours (even minutes) for that information or insight to become accessible.</p>
                </div>
            </div>

            <div className='w-[85%] mx-auto'>
                <div className='mt-20'>
                    <h2 className='text-5xl font-semibold'>About Shop</h2>
                </div>

                <div>
                    <FaqAccordion />
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Faqs
