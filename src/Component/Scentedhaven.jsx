import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Scentedhavenimg from './Scentedhavenimg'
import Recentscentedhaven from './Recentscentedhaven'

const Scentedhaven = () => {
  return (
    <div>
      <Navbar />

      <div>
        <Scentedhavenimg />
      </div>

      <div>
        <Recentscentedhaven />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  )
}

export default Scentedhaven
