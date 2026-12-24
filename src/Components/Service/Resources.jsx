import React from 'react'



function Resources({title,data}) {
  return (
    <section className='max-w-350 mx-auto md:py-20 md:px-20 px-6 py-8'>
        <div>
            <span className='text-[16px] text-[#534BC3]'>Our Specializations in</span>
            <h2 className='font-bold text-2xl text-zinc-800 mt-2'>{title}</h2>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-10 gap-5  md:mt-15 mt-8  auto-rows-fr'>
       {data.map((product,indx)=>(
         
            <div key={indx} className='  max-w-99.5 p-4 w-full bg-zinc-50 rounded-lg group  hover:bg-[#413B98] hover:text-white'>
          <div className='flex rounded-lg w-16 h-16 justify-center items-center group-hover:bg-zinc-200 bg-[#DECAFE] '>
            <img src={product.image} alt="" className=' object-contain' />
            
          </div>
          <h2 className='mt-6 font-bold xl:text-xl text-[18px] whitespace-nowrap tracking-tight pr-4'>{product.title}</h2>
            <p className='  lg:mt-5 mt-4 text-sm     tracking-tight '>{product.para}</p>
        </div>
        ))}
                </div>

    </section>
  )
  
}

export default Resources


