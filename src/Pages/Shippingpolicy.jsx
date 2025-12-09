import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

const Shippingpolicy = () => {
    return (
        <div>

            <div>
                <Navbar />
            </div>

            <div className='bg-black pt-35 h-100'>
                <div className='w-[85%] mx-auto'>
                    <h2 className='text-white pt-17 text-5xl font-semibold'>Shipping & Policy</h2>
                    <p className='text-white pt-5 w-110 text-sm'>There are significant differences between the EU data protection and US data privacy laws. These standards must be met not only by businesses operating in the EU but also by any organization that transfers personal information collected concerning citizens of the EU.</p>
                </div>
            </div>

            <div className='w-[85%] mx-auto'>
                <div className='pt-15 text-sm'>
                    <p>Our policy lasts 30 days. If 30 days have gone by since your purchase, unfortunately we can’t offer you a refund or exchange.</p>
                    <p className='py-5'>To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging.</p>
                    <p>Several types of goods are exempt from being returned. Perishable goods such as food, flowers, newspapers or magazines cannot be returned. We also do not accept products that are hazardous materials, or flammable liquids or gases.</p>

                    <div className='py-5'>
                        <ul>
                            <span>Additional non-returnable items: </span>
                            <li>Gift cards </li>
                            <li>Downloadable software products </li>
                            <li>Some health and personal care items</li>
                        </ul>
                    </div>

                    <div>
                        <p>To complete your return, we require a receipt or proof of purchase.</p>
                        <p className='py-3'>Please do not send your purchase back to the manufacturer.</p>
                        <p className='w-130'>There are certain situations where only partial refunds are granted (if applicable)
                            Book with obvious signs of use </p>
                        <p className='w-150'>CD, DVD, VHS tape, software, video game, cassette tape, or vinyl record that has been opened
                            Any item not in its original condition, is damaged or missing parts for reasons not due to our error
                            Any item that is returned more than 30 days after delivery
                        </p>
                    </div>
                </div>

                <div>
                    <h2 className='font-bold py-5 '>Refunds (if applicable)</h2>
                    <div className='text-sm'>
                        <p>Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund. </p>
                        <p className='w-275'>If you are approved, then your refund will be processed, and a credit will automatically be applied to your credit card
                            or original method of payment, within a certain amount of days.</p>
                        <p className='pt-5'>Late or missing refunds (if applicable) </p>
                        <p>If you haven’t received a refund yet, first check your bank account again. </p>
                        <p>Then contact your credit card company, it may take some time before your refund is officially posted. </p>
                        <p>Next contact your bank. There is often some processing time before a refund is posted. </p>
                        <p>If you’ve done all of this and you still have not received your refund yet, please contact us at themesupport@shopify.com.</p>

                        <p className='pt-5'>Sale items (if applicable) </p>
                        <p>Only regular priced items may be refunded, unfortunately sale items cannot be refunded.</p>
                    </div>
                </div>

                <div>
                    <h2 className='font-bold py-5 '>Exchanges (if applicable)</h2>
                    <p className='text-sm'>We only replace items if they are defective or damaged. If you need to exchange it for the same item, send us an email at themesupport@shopify.com and send your item to: 150 Elgin Street, Ottawa ON K2P1L4, Canada.
                    </p>
                </div>

                <div>
                    <h2 className='font-bold py-5'>Gifts</h2>
                    <p className='text-sm'>If the item was marked as a gift when purchased and shipped directly to you, you’ll receive a gift credit for the value of your return. Once the returned item is received, a gift certificate will be mailed to you.
                    </p>
                    <p className='text-sm py-5'>If the item wasn’t marked as a gift when purchased, or the gift giver had the order shipped to themselves to give to you later, we will send a refund to the gift giver and he will find out about your return.
                    </p>
                </div>

                <div>
                    <h2 className='font-bold py-5'>Shipping</h2>
                    <p className='text-sm'>To return your product, you should mail your product to: 150 Elgin Street, Ottawa ON K2P1L4, Canada
                    </p>
                    <p className='text-sm py-5'>You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
                    </p>
                    <p className='text-sm'>Depending on where you live, the time it may take for your exchanged product to reach you, may vary.
                    </p>
                    <p className='text-sm py-5'>If you are shipping an item over $75, you should consider using a trackable shipping service or purchasing shipping insurance. We don’t guarantee that we will receive your returned item.
                    </p>
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Shippingpolicy
