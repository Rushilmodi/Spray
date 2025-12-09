import React from 'react'
import Navbar from '../Navbar'
import CardList from '../CardList'
import Blogcard from './Blogcard'
import Footer from '../Footer'

const Blogpage = () => {
  return (
    <div>
      <Navbar />

      <div className='w-[83%] mx-auto pt-52'>
        <h2 className='text-5xl font-bold'>News</h2>
      </div>

      <div>
         <Blogcard />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  )
}

export default Blogpage
