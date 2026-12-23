import React from 'react'
import Articla1 from '../../assets/Artical1.png'
import Articla2 from '../../assets/Artical2.png'
import Articla3 from '../../assets/Artical3.png'
import Articla4 from '../../assets/Artical4.png'
import Articla5 from '../../assets/Artical5.png'
import Articla6 from '../../assets/Artical6.png'

function Artical() {
  return (
    <section className='max-w-[1400px] mx-auto lg:px-20 px-8 py-10'>
        <h2 className='font-bold md:text-[30px] text-[26px] '>Our Article</h2>
         
        <div className='lg:columns-3 md:columns-2 columns-1 lg:gap-5  mt-6 lg:mt-15'>
    {data.map((item, idx) => (
      <div key={idx} className='mb-8 flex flex-col break-inside-avoid group cursor-pointer'>

        <img 
          src={item.img} 
          alt={item.title} 
          className={`w-full object-cover rounded-2xl
            ${
              
              idx === 1 ? "h-[170px]" :
              idx === 2 ? "h-[170px] md:mt-13" :
              idx === 3 ? "h-[170px] md:mt-4" :
              idx === 4 ? "h-[170px] " :
              "h-56"
            }`} 
        />

        <div className='flex gap-4 mt-5'>
          <span className='text-[13px] text-black font-medium'>{item.span1}</span>
          <span className='text-[13px] text-gray-500'>{item.span2}</span>
        </div>

        <h2 className='md:text-[18px] font-semibold leading-snug md:mb-0 max-w-[300px] text-black'>
          {item.title}
        </h2>

      </div>
    ))}

    
  </div>
              <div className=' md:mt-7 mt-4'>
                <button className='px-6 py-3 text-white text-[18px] font-medium bg-[#534BC3] rounded-full'>
      Load More 
    </button>
              </div>
    </section>
  )
}

export default Artical

const data = [
  {
    id: 1,
    img: Articla1,
    span1: "App Development",
    span2: "26 june, 2025",
    title: "Fitness App Development Cost : Compele Guide For 2025"
  },
  {
    id: 2,
    img: Articla2,
    span1: "Block Chain",
    span2: "26 june, 2025",
    title: "Upcoming Crypto Token Unlock : What investor need to know"
  },
  {
    id: 3,
    img:Articla3,
    span1: "Block Chain",
    span2: "26 june, 2025",
    title: "Top 10 Hardest Game in the World 2025"
  },
  {
    id: 4,
    img: Articla4,
    span1: "Block Chain",
    span2: "26 june, 2025",
    title: "Upcoming Crypto Token Unlock : What investor need to know"
  },
  {
    id: 5,
    img: Articla5,
    span1: "Block Chain",
    span2: "26 june, 2025",
    title: "Top 10 Hardest Game in the World 2025"
  },
  {
    id: 6,
    img: Articla6,
    span1: "Web Development",
    span2: "26 june, 2025",
    title: "Fitness App Development Cost : Compele Guide For 2025"
  },
];