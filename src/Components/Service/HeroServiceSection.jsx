
import React from 'react'
import ServiceImg from '../../assets/ServiceSecImg.png'
import ServicePage from './ServicePage'
import Resources from './Resources'
import Mobile from '../../assets/Mobile.png'
import Redisign from '../../assets/Redisign.png'
import Graphic from '../../assets/Graphic.png'
import PathToPerfection from './PathToPerfection'
import Testemonial from './../Testemonial/Testemonial'
import Blogs from '../Blogs/Blogs'
import FAQs from '../FAQs/FAQs'
import Contact from '../Contact/Contact'




const HeroServiceSection = () => {
  return (
    <div>
      <ServicePage title="Where Creativity Meets Usability"
         para="Designs that look great and feel effortless.We blend visual creativity with smart usability to create intuitive, user-first digital experiences." 
         image={ServiceImg}/>
         <Resources title="UI/UX DESIGN" data={[
          {title:"Mobile App Design Services",para:"A Mobile App Design Service Creat user-Friendly and visually appealing app interfaces, Focusing on UI/UX for saemless nivigation and engagment on mobile Devices.",image:Mobile},
          {title:"Redesign Services",para:"Outdated design can hurt your brand. We revamp existing websites and apps with clean layouts, better navigation, and responsive Ui that feels modern and intuitive across all devices.  ",image:Redisign},
          {title:"Graphic Design Services",para:"At Aura Studi, we see design as more than just visuals it,s a way to communication your message. every graphic we design is tailored to your brand, your audiance and your market goals.",image:Graphic}

         ]}/>

         <PathToPerfection/> 
         <Testemonial/>
         <Blogs/>
         <FAQs/>
         <Contact/>
    </div>
  )
}

export default HeroServiceSection
