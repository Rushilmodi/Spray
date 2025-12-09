import React from 'react'
import Navbar from './Navbar'
import Recentscentscribe from './Recentscentscribe'
import Scentscribeimg from './Scentscribeimg'
import Footer from './Footer'

const Scentscribe = () => {
  return (
    <div>
      <Navbar />

      <div>
        <Scentscribeimg />
      </div>

      <div>
        <Recentscentscribe />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  )
}

export default Scentscribe
