import React from 'react'
import { SlArrowLeftCircle } from 'react-icons/sl'
import Navbar from '../Navbar'
import Universalfragrancescards from './Universalfragrancescards'
import Footer from '../Footer'
import Card from './Card'
import { Link } from 'react-router-dom'

const Universalfragrances = () => {
    return (
        <div>
            <Navbar />

            <div className='bg-black pt-35 h-100'>
                <div className='w-[85%] mx-auto pt-15'>
                    <Link to='/'>
                        <div className='flex items-center gap-3'>
                            <SlArrowLeftCircle className='text-3xl text-white' />
                            <span className='text-white'>Back to Return</span>
                        </div>
                    </Link>
                    <h2 className='text-white py-2 text-5xl font-semibold'>Universal Fragrances</h2>
                </div>
            </div>

            <div>
                <Universalfragrancescards />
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

export default Universalfragrances
