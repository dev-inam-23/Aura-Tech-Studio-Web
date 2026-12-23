import React from 'react'
import SquareImg from '../../assets/Square.png'
import AboutHeader from '../../assets/aboutHeader 1.png'
function AboutHero() {
  return (
  <section className='bg-[#F5F5F5] overflow-hidden relative -mt-2 w-full lg:h-140 '>
     <div className='md:h-45 md:w-45 bg-[#DECAFE] absolute rounded-full -top-20 -left-20 '></div>
         <div className='md:h-45 md:w-45 bg-[#DECAFE] absolute rounded-full -top-20 -right-20 '></div> 
         <div className='md:h-45 md:w-45 bg-[#DECAFE] absolute rounded-full -top-20 -left-20 '>
            </div> <div className='md:h-45 md:w-45 bg-[#DECAFE] absolute rounded-full -bottom-20 -left-20 '></div>
             <div className='md:h-45 md:w-45 bg-[#DECAFE] absolute rounded-full -bottom-20 -right-20 '></div>
               <img src={SquareImg} alt="" className=' absolute  left-20 top-60 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  left-30 top-30 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  left-40 top-80 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  left-50 bottom-10 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  left-30 top-100 rounded-lg ' />
            <img src={SquareImg} alt="" className=' absolute  left-60 top-60 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-20 top-60 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  right-30 top-30 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-40 top-80 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-50 bottom-10 rounded-lg ' />
               <img src={SquareImg} alt="" className=' absolute  right-30 top-100 rounded-lg ' />
               <img src={SquareImg} alt="" className=' absolute  right-60 top-60 rounded-lg ' />
                 
                <img src={SquareImg} alt="" className=' absolute  right-160 bottom-20 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  right-40 top-80 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  right-90 bottom-10 rounded-lg ' />
               <img src={SquareImg} alt="" className=' absolute  right-100 bottom-50 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  right-150 bottom-40 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  left-110  bottom-10 rounded-lg ' />
                 
        <div className='max-w-[1400px] mx-auto py-5 px-10 md:px-10 lg:py-20    flex flex-col lg:flex-row 
        justify-center items-center lg:gap-15 gap-9 lg:mt-15 md:mt-30 mt-25    '>
       <div className=' max-w-[400px]  z-40 '>
           <h2 className='lg:text-5xl text-zinc-800 md:text-5xl text-3xl lg:font-bold font-bold  '  >About Us</h2>
           <p className='lg:text-[18px] text-[16px] text-balance mt-4 '> Aura Tech Studio is a leading software development agency with a team of full-stack developers, visionary designers, and tech enthusiasts - forging unparalleled digital solutions for a tech-driven world.</p>         
            </div>


          <div className='z-40  '  >
                  <img src={AboutHeader} alt="" className=' lg:max-h-[300px] lg:max-w-[461px]  object-cover' />               
                    </div>
       </div> 
        
    
    </section>

  )
}

export default AboutHero