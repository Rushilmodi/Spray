import React from 'react'
import Navbar from '../Component/Navbar'
import { GoArrowRight } from "react-icons/go";
import Footer from '../Component/Footer';


const Contactus = () => {
  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div className='bg-black pt-35 h-100'>
        <div className='w-[85%] mx-auto'>
          <h2 className='text-white pt-17 text-6xl font-semibold'>Contact</h2>
          <p className='text-white pt-5 w-110 text-sm'>the act or state of touching; a touching or meeting, as of two things or people. immediate proximity or association. an acquaintance, colleague, or relative through whom a person can gain access to information, favors, influential people, and the like.</p>
        </div>
      </div>

      <div className='relative'>
        <div className='absolute -top-50 right-15'>
          <div>
            <h2 className='text-6xl font-semibold text-white'>Contact form</h2>
          </div>
          <form className='border w-[100%] rounded-2xl h-120 mt-5 bg-white'>
            <div className='flex'>
              <div className='flex flex-col p-5'>
                <label>First name</label>
                <input className='border border-gray-300 p-3 rounded-xl w-70 mt-2' type="text" placeholder="First name" />
              </div>

              <div className='flex flex-col p-5'>
                <label>Last name</label>
                <input className='border border-gray-300 p-3 rounded-xl w-70 mt-2' type="text" placeholder="Last name" />
              </div>
            </div>

            <div className='flex'>
              <div className='flex flex-col p-5'>
                <label>Email</label>
                <input className='border border-gray-300 p-3 rounded-xl w-70 mt-2' type="email" placeholder="shop@company.com" />
              </div>

              <div className='flex flex-col p-5'>
                <label>Phone Number</label>
                <input className='border border-gray-300 p-3 rounded-xl w-70 mt-2' type="num" placeholder="Phone Number" />
              </div>
            </div>

            <div className='flex flex-col p-5'>
              <label>Description:</label>
              <textarea className='border border-gray-300 w-150 rounded-xl mt-2 p-3' placeholder='How Can We Help?'></textarea>
            </div>

            <div className='p-5'>
              <button className='border flex items-center gap-2 p-2 rounded-3xl w-50 font-bold bg-black text-white justify-center hover:text-black hover:bg-white cursor-pointer'>Send Message <GoArrowRight /></button>
            </div>
          </form>
        </div>
      </div>

      <div className='w-[85%] mx-auto'>
        <div className='flex gap-20 mt-20 ml-20'>
          <div>
            <h4 className='font-semibold'>CALL US</h4>
            <span className='cursor-pointer font-semibold '>+48 0021-32-12</span>
          </div>

          <div>
            <h4 className='font-semibold'>ADDRESS:</h4>
            <p className='pt-3'>1093 Marigold Lane,<br />
              Coral Way, Miami,<br />
              Florida, 33169</p>
          </div>
        </div>

        <div className='ml-20'>
          <h4 className='font-semibold'>EMAIL:</h4>
          <span className='cursor-pointer font-semibold'>shop@company.com</span>
        </div>
      </div>

      <div class="map mt-50">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2382.0264691552466!2d-6.261854324014649!3d53.34278237499103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e9b9e1777e3%3A0xf0c386e79dfddfc0!2s1-2%20Adam%20Court%2C%20Sr%C3%A1id%20Grafton%2C%20Dublin%202%2C%20D02%20W0Y7%2C%20Ireland!5e0!3m2!1sen!2sin!4v1756802830680!5m2!1sen!2sin"
          width="100%" height="450" loading="lazy"></iframe>
      </div>


      <div >
        <Footer />
      </div>

    </div>
  )
}

export default Contactus
