import React from 'react'
import { GoSquareFill } from 'react-icons/go'

const Service = () => {
  return (
    <section>
        <div className='max-w-325 mx-auto md:px-20 px-10 py-30 -mt-45'>
            <div className='flex w-fit justify-center items-center gap-2 mb-5'> 
               <hr className='flex w-10 border-2 text-zinc-700 ' />
                <h1 className='text-[#534BC3] text-2xl'>Services</h1>
            </div>
            <h2 className='text-2xl text-balance font-semibold '>We Provide a Wide Range Of Services</h2>
           
             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center gap-x-10 mt-12 mx-auto max-w-[1140px ]  items-stretch '>
                {services.map((item,index)=>(
                    <div key={index} className='bg-zinc-100 border-l-5 rounded-xl 
                    border-[#4e46b6] p-5 mb-10 w-full gap-y-5'>
                         <h3 className=' font-semibold text-zinc-800'>{item.title}</h3>
                         <ul className='mt-3 space-y-2 text-zinc-600 min-h-[100px]  '>
                            {item.points.map((point,i)=>(
                                <li  className='flex items-center gap-2 tracking-tight'
                                 key={i}><GoSquareFill className='text-zinc-800 shrink-0 text-[14px]'/>{point}</li>
                            ))}
                         </ul>
                    </div>
                ))}
        
           </div>

        </div>
    </section>
  )
}

export default Service

const services =[
    {
        title:"UI/UX Design",
        points:["Mobile app design","Web & Desktop Design","Redesign service","Graphic design services"]
    },
    {
        title:"Web Development",
        points:["Front-end devolpment","Back-end devolpment","Software architecture","Maintenance of legacy systems"]
    },{
        title:"Artificial Intelligence",
        points:["Reactive machine","Limited Memory","Theory of Mind","Self-aware"]
    },{
        title:"Flutter Development",
        points:["Flutter for Mobile Apps","Flutter for Web Apps","Flutter for Desktop Apps","Flutter for Embeded Devices"]
    },
]