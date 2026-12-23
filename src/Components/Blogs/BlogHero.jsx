import React from 'react'
import SquareImg from '../../assets/Square.png'
import { FiSearch } from 'react-icons/fi'
function BlogHero() {
  return (
        
        <section className='bg-[#F5F5F5] overflow-hidden relative -mt-2 w-full lg:h-140 '>
       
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
                <img src={SquareImg} alt="" className=' absolute  right-40 top-100 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-60 top-60 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-160 bottom-20 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-40 top-80 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-90 bottom-15 rounded-lg ' />
                <img src={SquareImg} alt="" className=' absolute  right-100 bottom-50 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  right-150 bottom-40 rounded-lg ' />
                 <img src={SquareImg} alt="" className=' absolute  left-110  bottom-10 rounded-lg ' />
                 
         <div className='max-w-7xl mx-auto py-10  md:px-10 lg:py-20 lg:px-20   flex flex-col lg:flex-row 
         justify-center items-center  lg:mt-15 md:mt-30 mt-20    '>
        <div className='  mx-auto  flex flex-col    gap-y-3 z-40 px-8 '>
            <h2 className='lg:text-5xl text-zinc-800 md:text-5xl text-2xl lg:leading-14 font-bold lg:max-w-[540px] '  ><span className='text-[#534BC3]'>Fueling Growth Through</span> Innovation And Creativity</h2>
            <p className='lg:max-w-[480px] lg:text-[18px]'>Stay in touch with the latest industry Trend Market insights and news Shaping the world tomorrow</p>
             
           
             <div className='bg-white rounded-full py-2 px-3 gap-1 flex items-center  justify-between'>
                <div className='  flex items-center gap-2 text-[18px]'>
                    <FiSearch className='text-3xl'/>
                    <input type="text" placeholder='Search' className='w-full focus:outline-none'/>
                
                </div>
                <button className='lg:px-6 px-4 py-3 bg-[#534BC3] rounded-full text-white font-semibold'>Search</button>
             </div>
        </div>
          
        </div> 
        
    
    </section>
  )
}

export default BlogHero