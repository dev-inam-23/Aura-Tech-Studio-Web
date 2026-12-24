import React from 'react'
import { useState } from "react";

const steps = [
  { title: "Requirements",
     desc: "In the requirement-gathering phase, we delve into the depths of your vision, needs, and aspirations to provide custom solutions." },
  { title: "Analysis and Planning",
     desc: "We analyze your project in detail and make a clear plan, timeline and strategy so that every step is clear." },
  { title: "Design and Prototyping",
     desc: "We create modern, clean and user-friendly designs and prototypes so you can see your product before development." },
  { title: "Software Development",
     desc: "Our developers build your product with clean code, best practices and high performance." },
  { title: "QA and Testing",
     desc: "We test every feature carefully to remove bugs and make sure everything works perfectly." },
  { title: "Deployment",
     desc: "After final testing and your approval, we launch your project live for your users." },
  { title: "Maintenance and Updates",
     desc: "We keep your product updated, secure and improving even after launch." },
];
function PathToPerfection() {
  const [active,setActive]=useState(0)
  return (
    <section className='max-w-350 mx-auto md:px-20 px-8 lg:py-20 py-10 bg-[#120F43] text-white'>
      <div className='flex flex-col'>
       <div className='max-w-185  '>
         <h2 className='font-semibold lg:text-[30px] md:text-3xl text-2xl '>Our Path to Perfection</h2>
        <p className='text-[16px] mt-4'>We follow a focused, step-by-step process to deliver smart,
           high-quality digital solutions — always aiming for perfection in every project.</p>

            <button className='lg:mt-10 py-3 px-5 mt-5 rounded-xl text-[15px] font-semibold  text-white border hover:text-zinc-800 duration-200 hover:bg-zinc-100 border-[#4C45B2] '>
                     <a href="">Book a Consultant</a>
              </button>
       </div>

       <div className=' flex-col relative mt-15 hidden lg:flex ' >
        <div className='h-0.5 left-0  w-full bg-zinc-300 absolute top-1 rounded-full'></div>
        
        <div className='flex justify-between relative '>
          
            <div className='flex justify-between w-full'>
        {steps.map((itm,idx)=>(
          <div onClick={()=>setActive(idx)} key={idx} className='flex-1'>
             <div  className={` w-3 h-3 z-10  bg-white absoulte rounded-full  ${idx === 0 ? 'text-[#d9c1fe] w-4 h-4':''}`}></div>

           <h3 className={`max-w-22.5 mt-4  text-sm  ${idx  === 0 ? 'text-white font-bold text-[15px]':'text-zinc-200'} `}>{itm.title}</h3>
          </div>
        ))}
        </div> 
        </div>
        {/* Stages  */}
        <div className=' max-w-127.5  mt-10'>
          <h2 className='font-bold text-[30px]'>Stage {String(active+1).padStart(2,"0")}</h2>
          <h3 className='font-bold text-2xl mt-8'>{steps[active].title}</h3>
          <p className='mt-6 text-zinc-100 h-22.5 overflow-y-auto leading-7'>{steps[active].desc}</p>
          </div> 
       </div>
       
        {/* mobile time line */}
         <div className='flex flex-row items-center  gap-x-15 relative mt-10 md:flex lg:hidden ' >
        <div className='h-full md:left-2.2 left-1  w-0.75 bg-zinc-300 absolute rounded-full'></div>
        
        <div className='flex flex-start  relative '>
          
            <div className='flex flex-col md:gap-y-8 gap-y-3  '>
        {steps.map((itm,idx)=>(
          <div onClick={()=>setActive(idx)} key={idx} className='flex gap-3  '>
             <div  className={` w-3 h-3 z-10 shrink-0 
                bg-white absoulte rounded-full ${idx === 0 ? 'bg-[#DECAFE]  w-4 h-4':''}`}></div>

           <h3 className={`max-w-22.5  text-sm  ${idx  === 0 ? 'text-white font-bold text-[15px]':'text-zinc-200'} `}>{itm.title}</h3>
          </div>
        ))}
        </div> 
        </div> 
          <div className=' md:max-w-100 max-w-75 hidden md:flex flex-col '>
          <h2 className='font-bold md:text-[30px] text-[18px] h-5'>Stage {String(active+1).padStart(2,"0")}</h2>
          <h3 className='font-bold md:text-2xl text-[16px] h-7.5 md:mt-8 mt-4 '>{steps[active].title}</h3>
          <p className='mt-6 text-zinc-100 md:h-22.5 h-47.5 text-[15px] leading-5'>{steps[active].desc}</p>
          </div>
       </div>
       <div className='  max-w-75 mt-5  flex flex-col lg:hidden md:hidden '>
          <h2 className='font-bold md:text-[30px] text-[18px] '>Stage {String(active+1).padStart(2,"0")}</h2>
          <h3 className='font-bold md:text-2xl text-[16px]   mt-2 '>{steps[active].title}</h3>
          <p className='mt-3 text-zinc-100 h-[60px]  text-[15px] leading-5'>{steps[active].desc}</p>
          </div>

      </div>
    </section>
  )
}

export default PathToPerfection
