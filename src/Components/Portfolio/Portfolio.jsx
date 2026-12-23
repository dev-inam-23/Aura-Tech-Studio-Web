import React from 'react'
import Image1 from '../../assets/Hopstack.png'
import Image2 from '../../assets/Aureon.png'
import Image3 from '../../assets/Goficr.png'
import Image4 from '../../assets/slicein.png'
import Image5 from '../../assets/ShopBox.png'
import Image6 from '../../assets/market.png'
import Image7 from '../../assets/action.png'
import Image8 from '../../assets/AurSolution.png'
import Image9 from '../../assets/hopstack9.png'
import Image10 from '../../assets/aur10.png'
import dots from '../../assets/3dot.png' 
import Contact from '../Contact/Contact'


function Portfolio() {
  return (
    
    <section>
      <div className='bg-[#120F43] max-w-[1400px] mx-auto lg:px-20 px-8 pt-15 pb-8'>
          <div className='  text-white max-w-[500px] mx-auto flex flex-col text-center items-center lg:mt-20 mt-10  '>
             <h2 className='md:text-[30px] text-2xl font-bold'>All case studies</h2>
             <p className='text-zinc-100 mt-3 text-[16px] '>Explore our portfolio of exceptional web design and custom Webflow websites that drive results for businesses worldwide.</p>
        </div>
      </div>
      <div className=' max-w-[1200px] mx-auto md:px-30 px-10 md:mb-20 mb-10  '>
        <p className='font-bold lg:text-[25px] text-2xl  lg:mt-15 mt-7'>Recent UX Design and Webflow projects</p>
        
        <div className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 lg:mt-10 mt-3  '>
        {projects.map((item)=>(
            <div key={item.id} className='border border-zinc-200 rounded-lg   lg:my-5 my-3 flex flex-col  '>
                <div className='w-full relative'>
                    <img src={item.image} alt={item.title} className=' rounded-lg  object-contain ' />
                    <div className='flex gap-1 absolute bottom-3 left-4 text-white'>
                   {item.imageTags?.map((tag,i)=>(
                     <span key={i} className='flex gap-1 text-[13px]'>
               
                    {tag.label}

                         { tag.icon && i !== item.imageTags.length - 1 && (
                       <img src={tag.icon} alt="" className='w-5 h-5' />
                        )}
                   </span>
               ))}
                </div>
                </div>
                
                <div className='px-5 mt-5'>
                    <h2 className='text-[23px] font-bold'>{item.title}</h2>
                    <p className='mt-4 text-zinc-700 text-[15px]'>{item.desc}</p>
                </div>
                
               <div className='flex gap-2 p-3 flex-wrap'>
                {item.buttons.map((btn, i) => (
                  <a key={i} href={btn.link} className='border border-[#534BC3] text-zinc-800 font-semibold text-[13px] px-3 py-1.5 rounded-full hover:bg-[#0C056D] hover:text-white duration-300'>
                    {btn.label}
                  </a>
                ))}
              </div>
            </div>
        ))}

        </div>
      </div>
      <Contact/>
    </section>
  )
}

export default Portfolio
const projects = [
  {
    id: 1,
    image: Image1,
    title: "Hopstack",
    desc: "Hopstack is a SaaS platform for warehouse management to streamline and digitize your warehouse operations.",
    buttons: [
      { label: " B2B SaaS", link: "#" },
      { label: "Logistices", link: "#" },
      { label: "Fulfillment", link: "#" },
    ],
    imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 2,
    image: Image2,
    title: "Aureon Solutions",
    desc: "Aureon Solutions stands out as a leader in financial services, delivering tailored solutions like investment advisory, wealth migration, real estate insights, legacy planning, and merger & acquisition support to meet the unique needs of clients worldwide.",
    buttons: [
      { label: "Financial Service", link: "#" },
      { label: "Wealth managment", link: "#" },
      { label: "M&A", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 3,
    image: Image3,
    title: "GoFIGR",
    desc: "GoFIGR (formerly Flow of Work) is an AI driven talent marketplace platform for internal mobility and employee retention. It connects employee skills to internal opportunities, focusing on internal mobility and talent retention.",
    buttons: [
      { label: "AI", link: "#" },
      { label: "HrTech", link: "#" },
      { label: " B2B SaaS", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 4,
    image: Image4,
    title: "Sliceinn",
    desc: "Slice Inn is a startup in the hospitality space redefining the concept of communal living in urban settings, offering a seamless blend of home comfort and community connection.",
    buttons: [
      { label: "Hospitality", link: "#" },
      { label: "Real-Estate", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 5,
    image: Image5,
    title: "ShopBox",
    desc: "ShopBox offers affordable shipping solutions to Saint Lucia and the rest of the Caribbean. They enhance logistics efficiency with their premier freight forwarding services. They offer fast air and ocean shipping, with daily flights. Realtime package tracking with modern customer portal.",
    buttons: [
      { label: " B2B SaaS", link: "#" },
      { label: "Logistices", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 6,
    image:Image6,
    title: "Marketplace-Company",
    desc: "Empower India's gig and minimum wage workers through staffing, financial inclusion, and technology, enhancing their quality of life and workforce retention across industries",
    buttons: [
      { label: "SaaS", link: "#" },
      { label: "Marketplace", link: "#" },
      { label: "App", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 7,
    image: Image7,
    title: "Action Health Hub",
    desc: "Action Health Hub is a personalized longevity platform dedicated to transforming healthspan through science‑backed diagnostics and tailored lifestyle interventions",
    buttons: [
      { label: "B2B SaaS", link: "#" },
      { label: "Logistices", link: "#" },
      { label: "Fulfillment", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 8,
    image: Image8,
    title: "Aureon Solutions",
    desc: "Aureon Solutions stands out as a leader in financial services, delivering tailored solutions like investment advisory, wealth migration, real estate insights, legacy planning, and merger & acquisition support to meet the unique needs of clients worldwide.",
    buttons: [
      { label: "Financial Service", link: "#" },
      { label: "Wealth managment", link: "#" },
      { label: "M&A", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 9,
    image:Image9,
    title: "Hopstack",
    desc: "Hopstack is a SaaS platform for warehouse management to streamline and digitize your warehouse operations.",
    buttons: [
      { label: "B2B SaaS", link: "#" },
      { label: "Logistices", link: "#" },
      { label: "Fulfillment", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
  {
    id: 10,
    image: Image10,
    title: "Aureon Solutions",
    desc: "Aureon Solutions stands out as a leader in financial services, delivering tailored solutions like investment advisory, wealth migration, real estate insights, legacy planning, and merger & acquisition support to meet the unique needs of clients worldwide.",
    buttons: [
      { label: "Financial Service", link: "#" },
      { label: "Wealth managment", link: "#" },
      { label: "M&A", link: "#" },
    ],
     imageTags: [
  { label: "UI/UX Design", icon: dots  },
  { label: "Webflow", icon: dots  },
  { label: "SEO"},
],
  },
];