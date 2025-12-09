import React from 'react'
import Navbar from '../Navbar'
import Carttable from './Carttable'
import Footer from '../Footer'

const Compare = () => {
    return (
        <div>
            <Navbar />

            <div className='bg-black pt-35 h-100'>
                <div className='w-[85%] mx-auto'>
                    <h2 className='text-white pt-17 text-5xl font-semibold'>Compare</h2>
                    <p className='text-white pt-5 w-110 text-sm'>There are significant differences between the EU data protection and US data privacy laws. These standards must be met not only by businesses operating in the EU but also by any organization that transfers personal information collected concerning citizens of the EU.</p>
                </div>
            </div>

            <div className='text-5xl text-center font-bold pt-20'>
                <h2>Compare Product</h2>
            </div>
            <div>
                <Carttable />
            </div>

            <div className='p-4 flex justify-center my-3'>
                <button className='flex w-30 cursor-pointer justify-center hover:bg-white hover:text-black hover:border p-2 rounded-4xl gap-2 items-center bg-black text-white text-sm font-bold'>Clear All</button>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Compare
