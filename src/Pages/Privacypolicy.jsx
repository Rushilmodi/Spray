import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

const Privacypolicy = () => {
    return (
        <div>
            <div>
                <Navbar />
            </div>

            <div className='bg-black pt-35 h-100'>
                <div className='w-[85%] mx-auto'>
                    <h2 className='text-white pt-17 text-5xl font-semibold'>privacy policy </h2>
                    <p className='text-white pt-5 w-110 text-sm'>There are significant differences between the EU data protection and US data privacy laws. These standards must be met not only by businesses operating in the EU but also by any organization that transfers personal information collected concerning citizens of the EU.</p>
                </div>
            </div>

            <div className='w-[85%] mx-auto'>
                <div className='pt-15'>
                    <h2 className='text-5xl py-5'>Policy <b>Privacy</b></h2>
                    <b className='text-sm'>When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device. Additionally, as you browse the Site, we collect information about the individual web pages or products that you view, what websites or search terms referred you to the Site, and information about how you interact with the Site. We refer to this automatically-collected information as “Device Information”.</b>

                    <p className='py-5 text-sm'>Additionally when you make a purchase or attempt to make a purchase through the Site, we collect certain information from you, including your name, billing address, shipping address, payment information, email address, and phone number. We refer to this information as “Order Information”.When we talk about “Personal Information” in this Privacy Policy, we are talking both about Device Information and Order Information.</p>
                </div>

                <div>
                    <h2 className='font-semibold text-4xl py-5'>How do we use your personal information?</h2>
                    <p className='text-sm'>We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this Order Information to:</p>

                    <div className='py-3'>
                        <li className='text-sm '>Communicate with you.</li>
                        <li className='text-sm pt-1'>Screen our orders for potential risk or fraud.</li>
                        <li className='text-sm pt-1'>When in line with the preferences you have shared with us.</li>
                        <li className='text-sm pt-1'>provide you with information or advertising relating to our products or services.</li>

                        <p className='py-5 text-sm'>We use the Device Information that we collect to help us screen for potential risk and fraud (in particular, your IP address), and more generally to improve and optimize our Site (for example, by generating analytics about how our customers browse and interact with the Site, and to assess the success of our marketing and advertising campaigns).</p>
                    </div>
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Privacypolicy
