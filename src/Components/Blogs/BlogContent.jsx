import React from 'react'
import Roblox from '../../assets/Roblox.png'
function BlogContent() {
  return (
    <section className='max-w-[1400px] mx-auto lg:py-20 lg:px-20 px-10 py-5'>
              <h2 className='font-bold md:text-[33px] text-[26px]'>Recent Blogs</h2>

        <div className=' flex lg:flex-row flex-col gap-x-15 lg:mt-15 mt-6 max-w-[1100px] '>
      <div className='max-w-[450px] max-h-[390px] '>
        <img src={Roblox} alt="" className='w-full h-full' />
      </div>
       <div className='flex flex-col mt-6'>
        <div className='flex gap-3'>
            <span>Game</span>
        <span>26 june, 2025</span>
        </div>
        <h2 className='lg:text-[25px] text-[19px] font-medium'>How Do You Make Money in Roblox : Tips For Game Creators</h2>
        <p className='md:text-[18px] max-w-[450px] mt-2'>It Start with a Question : Can you Really make money in Roblox? not Just Roblox, Real Dollar i couldn,t Stop thinking About it ive making game...</p>
        <button className=' mt-4 px-6 py-3 w-fit  text-[16px] bg-[#534BC3] rounded-full text-white font-medium'>Read More</button>

       </div>
        </div>
    </section>
  )
}

export default BlogContent