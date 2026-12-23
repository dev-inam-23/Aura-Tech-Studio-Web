import React from 'react'
import clippath from "../../assets/Clippath .png"

function AboutSec() {
  return (
    <section>
         <div className='max-w-[1400px] mx-auto  lg:px-20 py-5 px-10 md:px-10 lg:py-20    flex flex-col lg:flex-row 
                justify-center items-center lg:gap-15 gap-9 lg:mt-15 md:mt-30 mt-25    '>
               <div className=' max-w-[490px] -mt-15  '>
                   <h2 className='lg:text-4xl text-zinc-800 md:text-4xl text-2xl lg:font-semibold font-bold  '  >Where Vision Turns Into Digital Reality</h2>
                   <p className='lg:text-[18px] text-[16px] text-balance mt-4'> At AURA STUDIO, we transform your bold ideas into powerful digital products. From concept to code, we build scalable, user-focused software that drives real results.</p>   
                   <p className='mt-3 lg:text-[18px] text-[16px] text-balance'>With a global team of developers, designers, and strategists, we work remotely — but we’re always connected to your vision. We turn your goals into digital products that matter.</p>      
                    </div>
        
        
                  <div className=' '  >
                          <img src={clippath } alt="" className=' lg:max-h-[300px] lg:max-w-[461px]  object-cover' />               
                            </div>
               </div> 
    </section>
  )
}

export default AboutSec