import React from 'react'
import HeroServiceSection from './HeroServiceSection'
import ServicePage from './ServicePage'
import WebDe from '../../assets/WebDev.png'
import Resources from './Resources'
import Frontend from '../../assets/front-end-programming.png'
import Backend from '../../assets/Backend.png'
import Codings from '../../assets/coding .png'
import PathToPerfection from './PathToPerfection'
import Testemonial from './../Testemonial/Testemonial'
import Blogs from '../Blogs/Blogs'
import FAQs from '../FAQs/FAQs'
import Contact from '../Contact/Contact'


function WebDev() {
  return (
    <div>
    <ServicePage title="Code That Powers Your Vision"
             para="From responsive websites to complex web apps, we build clean, scalable, and secure code tailored to your goals. Your vision drives the project — we bring the tech that makes it real."
             image={WebDe} />
             <Resources title="Web Development" data={[
                       {title:'Front-End Development',
                         para:'Front-end development is the process of building the visual and interactive parts of a website or web application using HTML, CSS, and JavaScript. It focuses on user interface (UI), user experience (UX), and ensuring responsiveness across devices.',
                         image:Frontend},
                       {title:'Back-End Development',
                        para:"Back-end development builds the server-side logic, databases, APIs, and infrastructure that power a website or web application.",
                        image:Backend},
                       {title:'Software Architecture',
                        para:'Software Architecture is the high-level structure of a software system, defining components, their interactions, and design principles to ensure scalability, maintainability, and performance.',
                         image:Codings},
             
                      ] } />
                <PathToPerfection/>    
                <Testemonial/> 
                 <Blogs/>
                <FAQs/>
                <Contact/>          
             </div>
             
  )
}

export default WebDev