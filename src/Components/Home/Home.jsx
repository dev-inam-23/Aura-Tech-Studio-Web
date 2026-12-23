import React from 'react'
import Hero from '../Hero/Hero'
import About from '../About/About'
import Service from '../Service/Service'
import WhyChooseUs from '../Why Choose Us/Why Choose Us'
import WorkingIndustry from '../WorkingIndustry/WorkingIndustry'
import Testemonial from '../Testemonial/Testemonial'
import Blogs from '../Blogs/Blogs'
import { FaQuran } from 'react-icons/fa'
import FAQs from '../FAQs/FAQs'
import Contact from '../Contact/Contact'


const Home = () => {
  return (
    <div>
        
        <Hero title="Software Designand Development Company"
         desc="Aura Tech Studio is a multidisciplinary design and development
                 agency working with individual startups and enterprises worldwide."
                 button1="Get a Qoute"
                 button2="Our Works"/>
        <About/>
        <Service/>
        <WhyChooseUs/>
        <WorkingIndustry/>
        <Testemonial/>
        <Blogs/>
        <FAQs/>
        <Contact/>
    </div>
  )
}

export default Home