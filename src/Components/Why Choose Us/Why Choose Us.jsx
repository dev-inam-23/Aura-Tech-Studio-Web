import React from 'react'
import Logo1 from '../../assets/logo1.png'
import Logo2 from '../../assets/logo2.png'
import Logo3 from '../../assets/logo3.png'
import Logo4 from '../../assets/logo4.png'
import Logo5 from '../../assets/logo5.png'
import Logo6 from '../../assets/logo6.png'

const WhyChooseUs = () => {
  return (
    <section className=' bg-[#120F43] mx-auto'>
        <div className='max-w-350 mx-auto md:px-20 px-8 pt-10 pb-12'>
            <div className='flex  justify-center items-center gap-2 mb-5'> 
               <hr className='flex w-10 border-2 text-white' />
                <h1 className=' md:text-2xl text-[20px] text-white'>Some Reason</h1>
            </div>
            <h1 className='text-center md:text-4xl text-2xl text-white font-semibold'> Why Choose Us?</h1>

            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 max-w-300 gap-10 mt-8 md:mt-15'>
              {pakcket.map((item , idx)=>(
                <div key={item.id} className='border rounded-2xl border-[#DECAFE] p-5 flex  flex-col items-center'>
                    <div className=' w-20 h-20 flex justify-center items-center bg-white rounded-full mb-3'>
                        <img src={item.image} alt="" className='object-cover  p-3'/>
                    </div>
                    <div className='text-white text-center '>
                        <h2 className=' font-semibold pb-4'>{item.tittle}</h2>
                        <p className='text-[14px]'>{item.para}</p>
                    </div>

                </div>
              ))}
            </div>

        </div>
    </section>
  )
}

export default WhyChooseUs

const pakcket =[
    {
        id:1,
        tittle:"Client Focused Approach",
        para:"We Listen Understand, and solve problem with Precision.",
        image:Logo1
    },
      {
       id:2,
        tittle:"End To End Services",
        para:"From design to development we do it all in house",
        image:Logo4
    },  {
                id:3,
        tittle:"Fast & Reliable Delivery",
        para:"We respect your Time and always Meet deadlines",
        image:Logo5
    },  {
        id:4,
        tittle:"Innovation with Ai",
        para:"Stay ahead with smart, Ai-powered Solution.",
        image:Logo6
    },  {
        id:5,
        tittle:"Skilled & Passionate Team",
        para:"Expert in UI/UX, Web, Flutter, and Ai Who Love what they do.",
        image:Logo3
    },  {
        id:6,
        tittle:"Proven Track Record",
        para:"100+ Project 147 satisfied clients across industries.",
        image:Logo2
    },
]