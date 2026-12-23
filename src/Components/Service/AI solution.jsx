import React from 'react'
import ServicePage from './ServicePage'
import AiSolution from '../../assets/AiSolution.png'
import Resources from './Resources'
import ReactNat from '../../assets/ReactNat.png'
import LimittedMemory from '../../assets/LimittedMemory.png'
import AISect3 from '../../assets/AISect3.png'
import PathToPerfection from './PathToPerfection'
import Testemonial from './../Testemonial/Testemonial'
import Blogs from '../Blogs/Blogs'
import FAQs from '../FAQs/FAQs'
import Contact from '../Contact/Contact'


function AIsolution() {
  return (
    <div>
        <ServicePage title="AI Solutions That Drive Real Business Impact" para="From automation to predictive analytics, our intelligent solutions help businesses make smarter decisions, reduce costs, and scale faster — all backed by data you can trust." 
        image={AiSolution}/>

        <Resources  title="Artificial Intelligence" data={[
                  {title:"Reactive Machines",para:"The most basic form of AI, designed to deliver instant responses without memory or learning. Perfect for fast, rule-based tasks like chatbots and simple automation.",image:ReactNat},
                  {title:"Limited Memory",para:"The most basic form of AI, designed to deliver instant re A more advanced type of AI that learns from past data and makes better decisions over time. Used in self-driving cars, predictive analytics, and smart assistants.",image:LimittedMemory},
                  {title:"Theory of Mind",para:"A future generation of AI that will understand human emotions, beliefs, and intentions. This type of AI will interact socially and make decisions based on empathy and awareness",image:AISect3}
        
                 ]}/>
                 <PathToPerfection/>
                 <Testemonial/>
                  <Blogs/>
                  <FAQs/>
                 <Contact/>
    </div>
  )
}

export default AIsolution