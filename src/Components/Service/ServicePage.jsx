import React from 'react'
import SquareImg from '../../assets/Square.png'
import Button from '../Button/Button'


function ServicePage({title,image,para}) {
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
                 
         <div className='max-w-7xl mx-auto py-10 px-10 md:px-10 lg:py-20 lg:px-20   flex flex-col lg:flex-row 
         justify-center items-center gap-5 lg:mt-5 md:mt-30 mt-25    '>
        <div className='  mx-auto  flex flex-col lg:pl-7    gap-y-5 z-40  '>
            <h2 className='lg:text-5xl text-zinc-800 md:text-5xl text-3xl lg:font-semibold font-bold max-w-[500px] '  >{title}</h2>
            <p className='max-w-[400px] text-[18px]'>{para} </p>
                 <div className='lg:mt-5 flex flex-row  text-nowraw z-40  w-fit'>
                    <Button text="Let's talk" bgColor='bg-[#534BC3]' textColor='text-white'/>
                    <Button text="Our Work"   />
                 </div>

              
        </div>
           <div className='z-40 lg:pr-15 p-5'  >
                    <img src={image} alt="" className='lg:max-w-[370px]  object-cover' />
                 </div>
        </div> 
        
    
    </section>

    

    
  )
}

export default ServicePage
