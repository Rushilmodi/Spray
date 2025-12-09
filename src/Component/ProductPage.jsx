import React from 'react'
import Navbar from './Navbar'
import { SlArrowLeftCircle } from 'react-icons/sl'
import Productspagescards from './Productspagescards'
import Card from './Collection/Card'
import Footer from './Footer'

const ProductPage = () => {
    return (
        <div>
            <Navbar />

            <div className='bg-black pt-35 h-100'>
                <div className='w-[85%] mx-auto pt-15'>
                    <div className='flex items-center gap-3'>
                        <SlArrowLeftCircle className='text-3xl text-white' />
                        <span className='text-white'>Back to Return</span>
                    </div>
                    <h2 className='text-white py-2 text-6xl font-semibold'>Products</h2>
                </div>
            </div>

            <div>
                <Productspagescards />
            </div>

            <div className='w-[85%] mx-auto pt-15'>
                <div className='text-4xl font-bold'>
                    <h2>Transforming Surfaces with Spray Mastery</h2>
                </div>

                <div>
                    <Card />
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default ProductPage
