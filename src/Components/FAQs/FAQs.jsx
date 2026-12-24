import React from 'react'
import { FaChevronDown,FaChevronUp  } from 'react-icons/fa'
import { useState } from 'react'

function FAQs() {
  const [openIndex , setOpenIndex]=useState(null)
  const faqs = [
    {
      number: '01',
      question: "What software development and AI services do you offer?",
      answer: "We offer web development, mobile app development, UI/UX design, and AI solutions like chatbots, automation, and custom AI integrations tailored to your business needs."
    },
    {
       number: '02',
      question: "How long does it take to develop a software project?",
      answer: "It depends on the project size. A simple website takes 1-2 weeks, while a full web or mobile app can take 4-12 weeks. We share a clear timeline before starting."
    },
    {
       number: '03',
      question: "Which tools are best for UI/UX design?",
      answer: "We mainly use Figma, Adobe XD, and Framer for UI/UX design. These tools help us create modern, user-friendly and responsive designs for web and mobile."
    },
    {
       id: '04',
      question: "How much do UX/UI design services cost?",
      answer: "Cost depends on screens and complexity. A basic landing page design starts from a small budget, while a complete app design costs more. Contact us for a free quote."
    },
  ]

  function handelClick(idx) {
    if (openIndex === idx) {
      setOpenIndex(null)
    }else{
      setOpenIndex(idx)
    }
  }
  return (
    <section>
      <div className='max-w-350 mx-auto lg:px-20 px-6 py-10 lg:py-30'>
          < div className='flex  justify-center items-center gap-2 md:mb-5 mb-3'> 
              
                <h2 className='text-zinc-800 font-semibold text-2xl tracking-tight'>Frequently Asked Questions<span className='text-[#534BC3]'>(FAQs)</span></h2>
                
            </div>

            <div className='max-w-250 mx-auto md:mt-10  '>
              {faqs.map((item,idx)=>{

                let isOpen = false;
                if(openIndex === idx){
                  isOpen = true
                }
                return(
                 <div key={idx} onClick={()=> handelClick(idx)} className=' cursor-pointer'>
                   <div className='flex justify-between  items-center gap-2'>
                    <div className='flex gap-3 mt-5' >
                      <span className='text-gray-400 text-[18px] font-bold'>0{idx + 1}</span>
                      <h3 className='md:text-[18px] tracking-tight font-semibold'>{item.question}</h3>
                    </div>

                     <span className='text-gray-500 text-[18px]'>{isOpen? <FaChevronUp />:<FaChevronDown/>}</span>
                  </div>
                  {isOpen && (
                    <p className='text-gray-500 text-[14px] mt-1 md:px-[30px] px-5 '>{item.answer}</p>
                  )}
                 </div>
                  
                )
              }
              )}
            
            </div>
      </div>
    </section>
  )
}

export default FAQs