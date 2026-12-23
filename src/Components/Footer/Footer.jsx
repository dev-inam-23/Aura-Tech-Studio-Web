import React from 'react'
import FooterTmg from '../../assets/FooterLogo.png'
import Phone from '../../assets/Phone.png'
import Email from '../../assets/Email.png'
import Serivce from '../../assets/ServiceIcon.png'
import Location from '../../assets/Location.png'


const Footer = () => {
  return (
  <footer className='bg-[#120F43] pt-10 px-10 lg:px-20 sm:px-10  max-w-[1400px] mx-auto'>
      <div className='w-full max-w-[1300px] mx-auto pb-10'>
        <div className='bg-white w-[100px] h-[100px] p-2 flex justify-center items-center rounded-full'>
          <img src={FooterTmg} alt="Logo" className='w-full' />
        </div>

        <div className='text-zinc-300 flex flex-wrap justify-between gap-8 mt-6'>
          <div className='max-w-[400px]'>
            <h1 className='font-semibold text-[24px] mb-2'>Aura Tech Studio</h1>
            <h2 className='text-[20px]'>Innovating The Future</h2>
            <p className='mt-5 text-base leading-6'>
              "Aura Tech Studio is a pioneering software development company that delivers cutting-edge web, mobile, and AI solutions, complemented by strategic digital marketing services. Our comprehensive offerings also include expert staff augmentation."
            </p>
          </div>

          <div className='flex flex-col'>
            <h1 className='font-semibold text-[24px] mb-6'>Company</h1>
            <a href="#" className='mb-4 text-[16px] hover:text-white'>Portfolio</a>
            <a href="#" className='mb-4 text-[16px] hover:text-white'>Blogs</a>
            <a href="#" className='mb-4 text-[16px] hover:text-white'>About Us</a>
            <a href="#" className='mb-4 text-[16px] hover:text-white'>Contact Us</a>
          </div>

          <div className='flex flex-col'>
            <h1 className='font-semibold text-[24px] mb-6'>Our Services</h1>
            <a href="#" className='text-[16px] pb-4 hover:text-white'>UI/UX Design</a>
            <a href="#" className='text-[16px] pb-4 hover:text-white'>Web Development</a>
            <a href="#" className='text-[16px] pb-4 hover:text-white'>Flutter Development</a>
            <a href="#" className='text-[16px] pb-4 hover:text-white'>Artificial Intelligence</a>
          </div>

          <div className='max-w-[250px]'>
            <h1 className='font-semibold text-[24px]'>Get in Touch</h1>

            <div className='flex items-center gap-3 mt-6'>
              <div className='w-10 h-10 shrink-0 rounded-full bg-white flex justify-center items-center p-2'>
                <img src={Location} alt="Location" className='w-full' />
              </div>
              <p>Kohat Pindi Road</p>
            </div>

            <div className='flex items-center gap-3 mt-4'>
              <div className='w-10 h-10 shrink-0 rounded-full bg-white flex justify-center items-center p-2'>
                <img src={Phone} alt="Phone" className='w-full' />
              </div>
              <p>0333-2331077</p>
            </div>

            <div className='flex items-center gap-3 mt-4'>
              <div className='w-10 h-10 shrink-0 rounded-full bg-white flex justify-center items-center p-2'>
                <img src={Email} alt="Email" className='w-full' />
              </div>
              <p>aura11@gmail.com</p>
            </div>

            <div className='flex items-center gap-3 mt-4'>
              <div className='w-10 h-10 shrink-0 rounded-full bg-white flex justify-center items-center p-2'>
                <img src={Serivce} alt="Service" className='w-full' />
              </div>
              <p>24/7 service</p>
            </div>
          </div>
        </div>
      </div>

      <hr className='text-zinc-500' />
      <p className='text-zinc-300 text-center py-3'>&copy; 2025 Aura Tech Studio, All Rights Reserved</p>
    </footer>
  )
}

export default Footer