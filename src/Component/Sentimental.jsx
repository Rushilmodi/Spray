import React from 'react'
import Navbar from './Navbar'
import Sentimentalimg from './Sentimentalimg'
import Recentsentimental from './Recentsentimental'
import Footer from './Footer'

const Sentimental = () => {
    return (
        <div>
            <Navbar />

            <div>
                <Sentimentalimg />
            </div>

            <div>
                <Recentsentimental />
            </div>
            
            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Sentimental
