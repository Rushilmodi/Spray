import React from 'react'
import { FiMessageSquare } from 'react-icons/fi'
import { LuTag } from 'react-icons/lu'
import { MdOutlineDateRange } from 'react-icons/md'
import { RiDoubleQuotesL, RiShare2Line } from 'react-icons/ri'
import { Link } from 'react-router-dom'

const Recentscentedhaven = () => {
    return (
        <div>
            <div className='flex w-[85%] mx-auto pt-20'>
                <div className=''>
                    <img className='w-190 cursor-pointer' src="https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1465.png?v=1700117611" alt="" />
                    <div className='flex gap-10 text-sm pt-2'>
                        <span>WorkDo</span>
                        <span className='flex items-center gap-1'><MdOutlineDateRange className='text-xl' /> November 16, 2023
                        </span>
                        <span className='cursor-pointer'>news</span>
                        <span className='flex items-center gap-1'><FiMessageSquare className='text-xl' /> 0 Comments</span>
                        <span className='flex items-center cursor-pointer gap-1'><RiShare2Line className='text-xl' /> Share</span>
                        <span className='flex items-center cursor-pointer gap-1'><LuTag className='text-xl' />article</span>
                    </div>

                    <div>
                        <h2 className='py-3 text-3xl font-bold'>The Scented Haven</h2>
                        <p className='font-bold w-160 py-3'>Our raw materials derived from nature delivered to us with love by the farmers and the distillers. And since we take a lot from them, we try to give it back. We give away one percent of our gross annual sale for the education of underprivileged kids – the children of farmers and the labor in distilleries.</p>
                        <p className='text-sm w-181'>Good Vibes Only Perfume is a delightful fragrance that encapsulates the essence of positivity, joy, and a carefree spirit. It is a scent that radiates happiness and spreads a contagious aura of optimism wherever it goes.The initial burst of Good Vibes Only Perfume is like a sunlit citrus explosion. The vibrant notes of juicy oranges and zesty lemons instantly uplift your mood, creating a feeling of pure bliss and energy. These invigorating citrus notes awaken your senses and set the stage for a refreshing olfactory journey.As the fragrance unfolds, a bouquet of blooming flowers takes center stage. The delicate petals of jasmine and lily of the valley embrace you with their sweet, floral embrace. The floral accords exude a sense of femininity and grace, evoking feelings of warmth and serenity.
                        </p>
                    </div>

                    <div>
                        <img className='w-170 py-5' src="https://cdn.shopify.com/s/files/1/0618/3518/2257/files/blog-banner.jpg?v=1667190025" alt="" />
                        <p className='text-sm w-182'>At its core, Good Vibes Only Perfume reveals a subtle hint of tropical fruits, adding a touch of exoticism and playfulness to the fragrance. The succulent notes of pineapple and mango transport you to a sun-kissed paradise, where worries melt away and a sense of carefree joy fills the air.The fragrance settles into a comforting base that wraps you in a warm embrace.</p>
                    </div>

                    <div className='py-5 flex gap-3'>
                        <RiDoubleQuotesL className='text-5xl' />
                        <p className='font-semibold mt-3 text-xl w-145'>At the heart of the fragrance, a mesmerizing bouquet of delicate flowers unfolds. The velvety petals of jasmine and rose intertwine, exuding an intoxicating floral symphony that evokes a sense of timeless grace and sophistication. The floral accord is further enriched with hints of ylang-ylang, adding a touch of exotic allure and sensuality.</p>
                    </div>
                </div>

                <div>
                    <div className='ml-10'>
                        <h2 className='text-4xl font-bold'>Recent Articles</h2>
                        <div className='border border-gray-300 rounded-2xl w-80 mt-5'>
                            <Link to="/articlepage">
                                <img className='rounded rounded-t-2xl cursor-pointer' src="https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1474_368x.png?v=1700117820" alt="" />
                            </Link>
                            <div className='p-3'>
                                <span>ARTICLE</span>
                                <h2 className='font-semibold text-xl'>Aromatics Anonymous</h2>
                                <p className='text-sm py-3 w-73'>We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it, we will generate a return pickup and replace it until you find your...</p>
                                <div className='flex justify-between item-center'>
                                    <button className='bg-black text-white w-30 p-2 rounded-4xl hover:border hover:bg-white hover:text-black text-sm font-semibold cursor-pointer'>Read more</button>
                                    <span className='text-sm'>Nov 16, 2023</span>
                                </div>
                            </div>
                        </div>

                        <div className='border border-gray-300 rounded-2xl w-80 mt-5'>
                            <Link to="/perfumediaries">
                                <img className='rounded rounded-t-2xl  cursor-pointer' src="https://sprays-workdo.myshopify.com/cdn/shop/articles/image_1472_368x.png?v=1700117750" alt="" />
                            </Link>
                            <div className='p-3'>
                                <span>ARTICLE</span>
                                <h2 className='font-semibold text-xl'>The Perfume Diaries</h2>
                                <p className='text-sm py-3 w-75'>Fragrance microcapsule pigment is an encapsulated fragrance produced by micro-encapsulation technology and can be applied in textile finishing and the process for scented...</p>
                                <div className='flex justify-between item-center'>
                                    <button className='bg-black text-white w-30 p-2 rounded-4xl hover:border hover:bg-white hover:text-black text-sm font-semibold cursor-pointer'>Read more</button>
                                    <span className='text-sm'>Nov 16, 2023</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='ml-10 pt-10'>
                        <div className='border p-3 rounded-2xl'>
                            <span className='border-b font-bold text-xl'>Categories</span>
                            <p className='cursor-pointer pt-3'>Article</p>
                        </div>
                    </div>

                    {/* <div className='ml-10 pt-5'>
                              <h2 className='font-bold text-xl'>1 comment</h2>
                          </div> */}

                    {/* <div className='ml-10 pt-5'>
                              <div className='border p-5 rounded-2xl'>
                                  <div className='flex'>
                                      <TbUserSquareRounded className='text-4xl border p-1 bg-blue-100 rounded-full' />
                                      <div className='ml-5' >
                                          <h2 className='font-bold'>Hello</h2>
                                          <span className='text-sm'>January 23, 2025</span>
                                          <p className='py-1 text-sm'>Hello testing!</p>
                                      </div>
                                  </div>
                              </div>
                          </div> */}

                    <div className='ml-10 pt-5'>
                        <div className='border p-2 rounded-2xl'>
                            <h2 className='text-xl font-bold py-3'>Leave a Comment</h2>
                            <div>
                                <input className='border-gray-300 border w-75 rounded-4xl p-3 text-sm' type="text" placeholder='Name' />
                            </div>
                            <div>
                                <input className='border-gray-300 border w-75 rounded-4xl p-3 my-3 text-sm' type="email" placeholder='Email' />
                            </div>
                            <div>
                                <input className='border-gray-300 border w-75 rounded-4xl p-3 py-5 text-sm' type="text" placeholder='Message' />
                            </div>
                            <div className='mt-5'>
                                <button className='text-sm font-bold bg-black text-white p-3 rounded-4xl w-75 cursor-pointer hover:bg-white hover:text-black hover:border'>Post Comment</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Recentscentedhaven
