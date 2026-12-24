
import Arrow from '../../assets/Isolation.png'
import Clutch1 from '../../assets/Clutch (1).png'
import Clutch2 from '../../assets/Clutch (2).png'
import Clutch3 from '../../assets/Clutch (3).png'
import Clutch4 from '../../assets/Clutch (4).png'
import Clutch5 from '../../assets/Clutch (5).png'
import Clutch6 from '../../assets/Clutch (6).png'
import React, { useState, useRef } from 'react'

import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { FaStar } from 'react-icons/fa'




const Testemonial = () => {
        const [activeIndex, setActiveIndex] = useState(2)
  const swiperRef = useRef(null)

  // 1. PEHLE - reviews wala array
  
     const reviews = [
  {
    id: 1,
    platform: "Clutch",
    rating: 5.0,
    text: "Working with Aura Studio was a game-changer for our business. Their team developed our e-commerce site with great design and functionality. Timely delivery and excellent support!",
    name: "Hassan Raza",
    role: "CEO, TrendBuy.pk",
    image:Clutch1 ,
  },
  {
    id: 2,
    platform: "Google",
    rating: 6.0,
    text: "They turned our rough idea into a polished mobile app. Communication was clear at every step and the final product exceeded what we expected.",
    name: " Sara Ahmed",
    role: "Founder, CartNest",
    image: Clutch2,
  },
   {
    id: 3,
    platform: "Google",
    rating: 2.8,
    text: "From planning to deployment, the experience was smooth. They are a reliable technology partner we will keep working with.",
    name: "Ayesha Noor",
    role: "Director, Nexa Logistics",
    image: Clutch6,
  },
  
  {
    id: 4,
    platform: "Upwork",
    rating: 8.0,
    text: "The UI/UX work was outstanding. They understood our users and delivered a clean, intuitive dashboard on schedule.",
    name: "Usman Tariq",
    role: "CTO, DataPulse",
    image: Clutch4,
  },
  {
    id: 5,
    platform: "Clutch",
    rating: 9.0,
    text: "Great support even after launch. Any issue we reported was fixed quickly, and the team always suggested smart improvements.",
    name: " Bilal Hussain",
    role: "COO, FreshCrate",
    image: Clutch5,
  },
  {
    id: 6,
    platform: "GoodFirms",
    rating: 4.9,
    text: "Professional, fast and creative. Our new website loads quickly and our customers love the redesign. Highly recommended for any growing business.",
    name: "Ali Khan",
    role: "Marketing Head, BrightLoop",
    image: Clutch3,
  },
  
];
  // 2. YAHAN DALO - positions wala array 👇
  const positions = [
    "top-0 left-1/2 -translate-x-1/2 w-20 h-20",
    "top-[23%] left-2 w-20 h-20",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32",
    "top-[23%] right-2 w-20 h-20",
    "bottom-[11%] left-[11%] w-20 h-20",
    "bottom-[11%] right-[11%] w-20 h-20",
  ]

  // 3. PHIR - slide wala function
  const slideToLoop = (index) => {
    swiperRef.current?.slideToLoop(index);
    setActiveIndex(index);
  }

  return (
    <section className="w-full overflow-hidden bg-white ">
        <div className='max-w-[1400px] mx-auto flex flex-col items-center py-20 lg:py-30 lg:px-20 px-8   '>
             < div className='flex w-[270px] justify-center items-center gap-2 mb-4 md:mb-5   '> 
               <hr className='flex w-10  text-zinc-700 ' />
                <h1 className='text-[#534BC3] text-2xl'>Client Reviews</h1>
            </div>
            <div className='lg:flex  max-w-[950px] lg:mt-15   gap-19'>
                <div className='max-w-[390px] min-h-[148] flex items-end  '>
                  <h2 className='font-bold lg:text-5xl md:text-4xl text-3xl md:leading-[60px]'>What <span className='text-[#534BC3]'>Our Client</span> Saying</h2>
                </div>
                <div className='flex gap-5 items-center md:mt-5 mt-3'>
                <div className='max-w-[127px] flex  items-end'>
                    <img src={Arrow} alt="" />
                </div>
                <div className='max-w-[335px] p-4'>
                    <p>Yo Reddit! What's a small thing that anyone can do at nearly anytime to improve their mood and make them happier?</p>
                </div>
                </div>
            </div>

            <div className='lg:mt-15 mx-auto     '>
                {reviews.slice(0,1).map((item,idx)=>(
                    <div key={idx} className=' grid lg:grid-cols-2  md:grid-cols-1 max-w-[1200px]   lg:gap-x-10'>
                        {/* left side */}
                        <div className='max-w-[490px] w-full '>
                            <h1 className='md:text-[32px] text-[28px] md:leading-[88px] leading-[55px] font-semibold'>{reviews[activeIndex].platform}</h1>
                            <div className='flex flex-col min-h-[190px]'>

                                <div className='flex items-center '>
                                    <span className='flex md:text-[22px] text-[18px]  text-orange-500'>{Array.from({length:item.rating}).map((_,i)=>(<FaStar key={i} />))}</span>
                                <span>({reviews[activeIndex].rating.toFixed(1)})</span>
                                </div>
                                  <div className=''>          
                                <p className='text-zinc-800 text-[15px] leading-6 lg:mt-4 mt-3 min-h-[140px] ' >{reviews[activeIndex].text}</p>
                                <h3 className='-mt-5 pl-8 font-semibold'>{reviews[activeIndex].name},<span>{reviews[activeIndex].role}</span></h3>
                                  </div>
                            </div>
                            {/* icons arrow */}
                            <div className='flex  gap-5 mt-2  '>
                     <button onClick={()=> slideToLoop((activeIndex-1+ reviews.length)% reviews.length)}  className='bg-[#534BC3] text-white w-14 h-14 shrink-0 flex justify-center items-center text-3xl rounded-full p-1'>
                        <IoIosArrowBack/>
                     </button>                               
                     <button onClick={()=> slideToLoop((activeIndex+1)% reviews.length)} className='bg-[#534BC3] text-white w-14 h-14 shrink-0 flex justify-center items-center text-3xl rounded-full p-1'>
                        <IoIosArrowForward/>
                     </button>
                            </div>
                        </div>
                        {/* right side */}
                        <div className="relative mt-5   md:ml-10  w-full   md:w-100 md:h-100 h-87.5 rounded-full shrink-0    ">

                 {reviews.map((person, pIdx) => {
              const isActive = pIdx === activeIndex

              return (
             <img
        key={pIdx}
        src={person.image}
        alt={person.name}
        onClick={() => slideToLoop(pIdx)}
        className={`absolute  rounded-full object-cover cursor-pointer border-4 border-white transition-all duration-500
          ${positions[pIdx]}
          ${isActive
            ? 'lg:scale-110 scale-90  z-30 shadow-[0_20px_40px_rgba(0,0,0,0.35)] ring-4 ring-[#534BC3] opacity-100'
            : 'lg:scale-90 scale-80 z-10 shadow-md opacity-80'
          }
        `}
      />
    )
  })}

</div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Testemonial

