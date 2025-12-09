import React from 'react'
import Navbar from './Navbar'
import Perfumediariesimg from './Perfumediariesimg'
import Recentperfume from './Recentperfume'
import Footer from './Footer'

const Perfumediaries = () => {
    return (
        <div>
            <Navbar />

            <div>
                <Perfumediariesimg />
            </div>

            <div>
                <Recentperfume />
            </div>

            <div>
                <Footer />
            </div>

        </div>
    )
}

export default Perfumediaries
