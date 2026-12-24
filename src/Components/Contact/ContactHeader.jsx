import React from 'react'
import Contact from './Contact'
import Left from '../../assets/ContactLeft.png'
import Right from '../../assets/ContactRight.png'


function ContactHeader() {
  return (
    <section>
        <div className=' mx-auto  bg-[#120F43] md:pt-10 pt-13 text-white flex justify-between items-center '>
             <div className='md:max-w-30 lg:max-w-40 w-24 flex-1 p-1'>
                <img src={Left} alt="" className='w-full h-auto'/>
             </div>
            <h1 className='font-bold  md:text-4xl  text-2xl text-nowrap  '>Contact Us</h1>
            <div className='md:max-w-30 lg:max-w-40 w-24 flex-1 p-1'>
                <img src={Right} alt=""className='w-full h-auto' />
             </div>
        </div>
        <Contact/>
    </section>
  )
}

export default ContactHeader