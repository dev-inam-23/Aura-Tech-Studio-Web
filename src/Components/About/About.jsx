import React from 'react'
import BgImage from '../../assets/Group.png'
import { FaRegStar } from 'react-icons/fa'

const About = () => {
  return (
    <section className='-mt-20' >
        <div className='max-w-[1400px] mx-auto px-12 py-30'>
          <div className=' grid lg:grid-cols-2 grid-cols-1 items-center justify-center  lg:px-10    lg:gap-15'>
  {/* left side */}
  
            <div className='max-w-[500px] w-full '>

           <div className='flex w-fit justify-center items-center gap-2 mb-5'> 
               <hr className='flex w-10 border-2 text-zinc-700 ' />
                <h1 className='text-[#534BC3] text-2xl'>About us</h1>
            </div>
                <h2 className='text-2xl text-zinc-800 font-semibold pb-6'>Where Vision Turns Into Digital Reality</h2>
                <p className='text-xl pb-5  text-zinc-800'>At AURA STUDIO, we transform your bold ideas into powerful digital products. From concept to code, we build scalable, user-focused software that drives real results.</p>
                <p className='text-xl pb-5  text-zinc-800 '>With a global team of developers, designers, and strategists, we work remotely — but we’re always connected to your vision. We turn your goals into digital products that matter.</p>

                <button className='lg:mt-10 py-3 px-8  rounded-xl lg:text-xl md:text-[18px] text-[#534BC3] border border-[#534BC3] '>
                     <a href="">Learn more</a>
                  </button>
            </div>
            {/* right side */}
            <div className='max-w-[500px] mt-5 relative w-full'>
              <img src={BgImage} alt="" className='object-contain w-full' />
                {/* 5 star div */}
            <div className='flex absolute lg:top-15 lg:-left-15 top-15 -left-10 bg-white w-fit justify-center items-center lg:px-3 lg:py-1 px-2 py-1 gap-2 shadow-lg rounded-xl'>
                <div className='lg:w-8 lg:h-8 w-6 h-6   flex justify-center items-center text-[#534BC3] bg-[#DECAFE] text-xl rounded-full'><FaRegStar/></div>
                <div>
                    <span className='font-semibold text-zinc-800'>5 Star</span>
                    <p className='text-[14px]'>Reviews</p>
                </div>
            </div>
            </div>

          
          </div>
        </div>
    </section>
  )
}

export default About