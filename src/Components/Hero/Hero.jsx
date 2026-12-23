import React, { useState } from 'react'
import Button from '../Button/Button'
import SquareImg from '../../assets/Square.png'


function Hero({title,desc,button1,button2}) {

  return (
    <section className='bg-[#F5F5F5] overflow-hidden relative -mt- w-full '>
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
                 
       <div className='max-w-300 mx-auto flex justify-center -lg:mt-10 md:mt-35 mt-25   '>
        <div className=' p-5 mx-10 max-w-200 flex flex-col items-center justify-center text-center gap-y-7 '>
            <h1 className='lg:text-6xl md:text-5xl text-2xl font-bold tracking-tight'>{title}</h1>
            <p className='lg:text-2xl text-[17px] z-40 tracking-normal'>{desc} </p>
                 <div className='lg:mt-10 lg:flex-row whitespace-nowrap  md:mb-10 z-40 flex '>
                    <Button text={button1} bgColor='bg-[#534BC3]' textColor='text-white'/>
                    <Button  text={button2} />
                 </div>
        </div>
        </div> 
    </section>
  )
}

export default Hero