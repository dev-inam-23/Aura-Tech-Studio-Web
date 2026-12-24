import React from 'react'
import { useState } from 'react'
import logo from '../../assets/logo.png'
import { SlArrowDown, SlArrowUp } from "react-icons/sl";
import { IoMenu } from 'react-icons/io5';
import { RiMenu4Fill } from 'react-icons/ri';
import { Link, useLocation } from 'react-router-dom';
import Button from '../Button/Button';




function Navbar() {

      const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  function closeAll() {
    setIsOpen(false);
    setServicesOpen(false);
  };


  return (
  <header className=' max-w-350  mx-auto flex  justify-center   ' >
    <nav className='flex justify-between items-center fixed lg:w-full py-3  md:mt-3 z-50 md:w-130  w-full
    max-w-290 mx-auto bg-white rounded-lg px-5'>
      <div className='p-1 flex justify-center '>
           <img src={logo} alt={logo} className='max-w-35' />
      </div>
      <div className='  items-center gap-x-7 font-medium lg:flex hidden' >
        <Link to="/" className='text-zinc-700  hover:text-[#534BC3]'>Home</Link>
        <div className='relative'>
           <button onClick={()=>setServicesOpen(!servicesOpen)} className='flex items-center gap-2 text-zinc-700  hover:text-[#534BC3]'>
            Service <SlArrowDown/>
           </button>
           {
            servicesOpen && (
              <div className='top-11 shadow-lg absolute bg-white py-2 px-2 rounded-lg font-medium w-52 flex flex-col '>
                 <Link to="/heroServiceSection" onClick={()=>setServicesOpen(false)} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>UI/UX Design</Link>
                 <Link to="/WebDevelopment" onClick={()=>setServicesOpen(false)} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>Web Development</Link>
                  <Link to="/AppDevelopment" onClick={()=>setServicesOpen(false)} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>App Development</Link>
                  <Link to="/AIsolution" onClick={()=>setServicesOpen(false)} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>Artificial inteligence</Link>
                   </div>
            )
           }
        </div>
          <Link to="/Portfolio" className='text-zinc-700  hover:text-[#534BC3]'>Portfolio</Link>
           <Link to="/AboutMain" className='text-zinc-700  hover:text-[#534BC3]'>About Us</Link>
            <Link to="/ContactHeader" className='text-zinc-700  hover:text-[#534BC3]'>Contact Us</Link>
             <Link to="/BlogMain" className='text-zinc-700  hover:text-[#534BC3]'>Blogs</Link>
      </div>

      { location.pathname !== "/" &&(
        <div className='lg:flex hidden'>
        <Button textColor="text-white" bgColor="bg-[#534BC3]" text="Get a Qoute"/>
      </div>
      )

      }

    
        <button onClick={()=>setIsOpen(!isOpen)} className='lg:hidden text-3xl mr-5'>
          {isOpen ? <RiMenu4Fill/>:<IoMenu/>}
        </button>

      
         
    </nav>
      {isOpen && (
          <div className=' flex flex-col items-center mt-18 font-medium fixed w-full md:w-130 rounded-b-lg  z-90  gap-y-4 p-4 bg-white lg:hidden' >
        <Link to="/" onClick={()=>setIsOpen(false)} className='text-zinc-700  hover:text-[#534BC3]'>Home</Link>
        <div className='relative'>
           <button onClick={()=>setServicesOpen(!servicesOpen)} className='flex items-center gap-2 text-zinc-700  hover:text-[#534BC3]'>
            Service <SlArrowDown/>
           </button>
           {
            servicesOpen && (
              <div className='top-11 shadow-lg absolute bg-white py-2 px-2 rounded-lg w-52 flex flex-col '>
                 <Link to="/heroServiceSection" onClick={closeAll} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>UI/UX Design</Link>
                 <Link to="/WebDevelopment" onClick={closeAll} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>Web Development</Link>
                  <Link to="/AppDevelopment" onClick={closeAll} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>App Development</Link>
                  <Link to="/AIsolution" onClick={closeAll} className='text-zinc-700 block py-2 px-2  hover:text-[#534BC3]'>Artificial inteligence</Link>
                   </div>
            )
           }
        </div>
          <Link to="/Portfolio" onClick={()=>setIsOpen(false)} className='text-zinc-700  hover:text-[#534BC3]'>Portfolio</Link>
           <Link to="/AboutMain" onClick={()=>setIsOpen(false)} className='text-zinc-700  hover:text-[#534BC3]'>About Us</Link>
            <Link to="/ContactHeader" onClick={()=>setIsOpen(false)} className='text-zinc-700  hover:text-[#534BC3]'>Contact Us</Link>
             <Link to="/BlogMain" onClick={()=>setIsOpen(false)} className='text-zinc-700  hover:text-[#534BC3]'>Blogs</Link>

             { location.pathname !== "/" &&(
                 <div className='lg:hidden flex'>
                <Button textColor="text-white" bgColor="bg-[#534BC3]" text="Get a Qoute"/>
               </div>
                )

              }
      </div>
         )
        }
  </header>
  )
}

export default Navbar