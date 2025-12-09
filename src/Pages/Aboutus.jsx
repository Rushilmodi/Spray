import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

const Aboutus = () => {
  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div className='bg-black pt-35 h-100'>
        <div className='w-[85%] mx-auto'>
          <h2 className='text-white pt-17 text-5xl font-semibold'>About us</h2>
          <p className='text-white pt-5 w-110 text-sm'>The style of an "About Us" page can vary depending on the company and its target audience. However, there are some general tips that can help you create a well-written and engaging "About Us" page.</p>
        </div>
      </div>

      <div className='w-[85%] mx-auto'>
        <div>
          <h2 className='text-5xl font-semibold mt-20'>Our Cosmic Vision</h2>
          <div className='flex mt-7 gap-5'>
            <div>
              <p className='w-[100%] text-sm'>At Sprays, we are dedicated to bringing the marvels of the universe closer to you. Explore the wonders of space, embark on interstellar adventures, and dive into the mysteries of the cosmos right here with us.</p>
              <p className='mt-3 w-[100%] text-sm'>Delve into the infinite expanse of space at [Space Theme Name]. Join us on a journey of discovery as we uncover the secrets of distant galaxies, marvel at celestial phenomena, and ignite a passion for exploration among visitors of all ages.</p>
            </div>
            <div>
              <p className='w-[110%] text-sm'>Step into a realm of cosmic exploration and scientific wonderment at [Space Theme Name]. Our mission is to inspire curiosity about the universe, offering a gateway to the stars and fostering a deeper understanding of the vastness beyond our planet.</p>
              <p className='mt-3 w-[110%] text-sm'>Sprays invites you to transcend boundaries and venture into the endless expanse of space. Immerse yourself in a realm where imagination meets scientific discovery, and embark on an odyssey through the captivating realms of the universe.</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className='text-center mt-12'>
          <h2 className='text-5xl mx-auto w-250 font-semibold'>Our Spectacular Space-themed Experience Center</h2>
        </div>

        <div className='w-[85%] mx-auto'>
          <div className='flex gap-10 items-center pt-20'>
            <div className=''>
              <h2 className='text-4xl font-semibold py-7'>Cosmos Unveiled</h2>
              <p className='w-140 text-sm'>Welcome to Cosmos Unveiled, where the mysteries of the cosmos await your discovery. Step into our space-themed sanctuary and explore the vastness of the universe through interactive exhibits, captivating visuals, and a celebration of humanity's quest to understand the infinite expanse above us.</p>
              <p className='py-5 w-140 text-sm'>Celestial Adventures is your gateway to a universe of knowledge and wonder. We're dedicated to providing an immersive experience where you can delve into the realms of astronomy, space exploration, and the beauty of the night sky. Let's embark on an extraordinary cosmic expedition together.</p>
            </div>
            <div>
              <img className='w-130 h-90' src="https://sprays-workdo.myshopify.com/cdn/shop/files/about-img1.png?v=1700195886" alt="" />
            </div>
          </div>
        </div>

        <div className='w-[85%] mx-auto'>
          <div className='flex gap-25 items-center pt-20'>
            <div>
              <img className='w-130 h-90' src="https://sprays-workdo.myshopify.com/cdn/shop/files/about-img2.png?v=1700195885" alt="" />
            </div>

            <div className=''>
              <h2 className='text-4xl font-semibold py-7'>Space Explorers' Hub</h2>
              <p className='w-140 text-sm'>Welcome to the Space Explorers' Hub, where curiosity knows no bounds. Our mission is to cultivate a community of space enthusiasts, offering engaging experiences and interactive exhibits that celebrate the infinite wonders of the cosmos. Come and join our journey into the unknown.</p>
              <p className='py-5 w-140 text-sm'>At Discovering the Universe, we believe in the power of exploration and discovery. Join us in unraveling the mysteries of space, from the wonders of galaxies to the exploration of distant planets. Let's ignite your imagination and fuel your fascination with the cosmos.</p>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-20'>
        <div className='text-center'>
          <h2 className='font-semibold text-4xl py-5'>About our Services</h2>
          <p className='w-185 mx-auto text-sm'>Our mission is to empower individuals with knowledge and facilitate meaningful connections through our platform.We understand the importance of reliable and up-to-date information in today's fast-paced world.</p>
        </div>
      </div>

      <div className='w-[85%] mx-auto'>
        <div className='flex gap-5 mt-5'>
          <div className='border w-95 p-2'>
            <div className='flex items-center justify-between'>
              <h2 className='font-semibold text-xl py-2'>Fast delivery</h2>
              <img src="https://sprays-workdo.myshopify.com/cdn/shop/files/abt-1.png?v=1700195884" alt="" />
            </div>
            <p className='text-sm'>The specific delivery time will vary depending on the shipping address and the selected delivery option. Customers can track their order online...</p>
          </div>

          <div className='border w-95 p-2'>
            <div className='flex items-center justify-between'>
              <h2 className='font-semibold text-xl py-2'>Many offers</h2>
              <img src="https://sprays-workdo.myshopify.com/cdn/shop/files/abt-2.png?v=1700195884" alt="" />
            </div>
            <p className='text-sm'>CMS also offers a variety of training and technical assistance to help providers and state agencies meet their responsibilities under Medicare...</p>
          </div>

          <div className='border w-95 p-2'>
            <div className='flex items-center justify-between'>
              <h2 className='font-semibold text-xl py-2'>24/7 support</h2>
              <img src="https://sprays-workdo.myshopify.com/cdn/shop/files/abt-3.png?v=1700195884" alt="" />
            </div>
            <p className='text-sm'>CMS Service support is available 24 hours a day, 7 days a week. You can reach them by phone, email, or chat. Here are the contact information...</p>
          </div>
        </div>
      </div>

      <div>
        <Footer />
      </div>
    </div>
  )
}

export default Aboutus
