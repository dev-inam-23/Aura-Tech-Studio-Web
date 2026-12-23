import React from 'react'
import Blog1 from '../../assets/Blog1.jpg'
import Blog2 from '../../assets/blog2.png'
import Blog3 from '../../assets/blog3.png'
import Blog4 from '../../assets/blog4.png'


const Blogs = () => {
      const blogs = [
    
    {
      title: "Web Development Insights",
      date: "28/05/2025",
      image: Blog1,
    },{
      title: "UI/UX Design Trends",
      date: "28/05/2025",
      image: Blog2,
    },
    {
      title: "Flutter Tutorials & Mobile App Guides",
      date: "28/05/2025",
      image: Blog3,
    },
    {
      title: "Artificial Intelligence & Future Tech",
      date: "28/05/2025",
      image: Blog4,
    },
  ]
  return (
      <section>
          <div className='max-w-[1400px] mx-auto py-20 px-20 bg-zinc-100'>
        
            < div className='flex  justify-center items-center gap-2 mb-5'> 
               <hr className='flex w-10 border-2 text-zinc-700 ' />
                <h1 className='text-[#534BC3] text-2xl'>Blogs</h1>
                
            </div>
            <div className='flex flex-col items-center text-center max-w-[500px] mx-auto'>
                <h2 className='font-semibold text-2xl mb-4'>Explore What's New</h2>
                <p>Explore quick insights on tech, design, and development straight from the experts at Aura Tech Studio.</p>
            </div>

            <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-11 max-w-[1200px] mx-auto mt-10'>
              {blogs.map((item,indx)=>(
                <div key={indx} className='flex flex-col  h-ful overflow-hidden  '>
                    
                      <img src={item.image} alt=" " className='w-full h-[160px] object-contain' />
                    
                    <div className='mt-4 flex flex-col   '>
                        <h3 className='text-[17px] min-h-[44px]   tracking-tight '>{item.title}</h3>
                        <div className='flex  justify-between mt-3    '>
                            <a className='text-[16px]' href="">Learn More</a>
                         <span className='text-zinc-600'>                            
                            {item.date}
                         </span>                        
                     </div>
                    </div>
                </div>
              ))}
            </div>
    
          </div>
      </section>  
      )
}

export default Blogs