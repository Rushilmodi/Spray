import React from 'react'
import Navbar from '../Navbar'
import Articleimg from './Articleimg'
import Recentarticle from './Recentarticle'
import Footer from '../Footer'

const Articlepage = () => {
  return (
    <div>
      <Navbar />

      <div>
        <Articleimg />
      </div>

      <div>
        <Recentarticle />
      </div>

      <div>
        <Footer />
      </div>

    </div>
  )
}

export default Articlepage
