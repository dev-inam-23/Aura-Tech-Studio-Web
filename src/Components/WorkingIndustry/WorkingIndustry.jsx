import React, { useRef } from 'react'
import Vector1 from '../../assets/Component 31.png'
import Vector2 from '../../assets/Component 32.png'
import Vector3 from '../../assets/Component 33.png'
import Vector4 from '../../assets/component 34.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

const WorkingIndustry = () => {
  const swiperRef = useRef(null)
  const slides = [
    {
      img: Vector3 , 
    },
    {
      img:Vector4 ,       
    },
    {
      img:Vector1 ,  
    },
    {
      img:Vector2 ,
    },
    {
      img:Vector3 ,
    },{
      img:Vector4 ,
    }
  ]
  return (
    <section className='lg:px-20 px-5 py-10'>
        <div className='max-w-[1140px] w-full mx-auto lg:px-20 lg:py-20 py-15 px-6 bg-zinc-100'>
        <div className='grid lg:grid-cols-2 grid-cols-1' >
           <div className='max-w-[400px] mb-6'>
            < div className='flex w-fit justify-center items-center gap-2 mb-5'> 
               <hr className='flex w-10 border-2 text-zinc-700 ' />
                <h1 className='text-[#534BC3] text-2xl'>Working Industry</h1>
            </div>
            <h2 className=' text-xl text-zinc-800 font-semibold'>Scalable Solution For Every industry</h2>
           </div>
            <div className='max-w-[600px] '>
                <p className=' text-zinc-800 border-l-5 border-l-[#4e46b6] pl-5 '>We define our processes and work approach
                   depending on the industry your <br></br>
                    business operates in to match your exact requirements. We serve a wide range
                   <br></br> of industries; here are a few of our industrial projects assessment.</p>
                
            </div>
        </div>

        <div className=' mt-15 flex max-w-300 items-center gap-4'>
          <button
            type='button'
            aria-label='Previous industry projects'
            onClick={() => swiperRef.current?.slidePrev()}
            className='flex text-3xl h-12 w-12 shrink-0 items-center justify-center rounded-full border p-2'
          >
            <IoIosArrowBack />
          </button>
          <div className='min-w-[10px] '>
             <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        
        modules={[Pagination]}
        className="mySwiper w-full"
        spaceBetween={10}
        slidesPerView={1}
        breakpoints={{
          425:{slidesPerView: 1},
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        loop={true}
      >
        {slides.map((item,idx)=>(
               <SwiperSlide  key={idx}>
              <div className=' flex flex-col items-center'>
                 <div ><img src={item.img} alt="" /></div>
                 
              </div>
              </SwiperSlide>
            ))}    
      </Swiper>
          </div>
         <button
           type='button'
           aria-label='Next industry projects'
           onClick={() => swiperRef.current?.slideNext()}
           className='flex text-3xl h-12 w-12 shrink-0 items-center justify-center rounded-full border p-2'
         >
           <IoIosArrowForward />
         </button>
        </div>
        </div>
    </section>
  )
}

export default WorkingIndustry


  