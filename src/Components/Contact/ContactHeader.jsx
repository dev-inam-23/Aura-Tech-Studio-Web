import React from 'react'
import Contact from './Contact'
import Left from '../../assets/ContactLeft.png'
import Right from '../../assets/ContactRight.png'


function ContactHeader() {
  return (
    <section>
        <div className='max-w-[1400px] mx-auto  bg-[#120F43] pt-10 text-amber-50 flex justify-between items-center '>
             <div className='max-w-30 flex p-1'>
                <img src={Left} alt="" />
             </div>
            <h1 className='font-bold  text-4xl   '>Contact Us</h1>
            <div className='max-w-30 flex p-1'>
                <img src={Right} alt="" />
             </div>
        </div>
        <Contact/>
    </section>
  )
}

export default ContactHeader