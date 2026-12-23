import React from 'react'
import ServicePage from './ServicePage'
import AppDevelop from '../../assets/AppDev.png'
import Resources from './Resources'
import FlutterEnd from '../../assets/FlutterEnd.png'
import FlutterWeb from '../../assets/FlutterWeb.png'
import FlutterDesk from '../../assets/FlutterDesk.png'
import PathToPerfection from './PathToPerfection'
import Testemonial from './../Testemonial/Testemonial'
import Blogs from '../Blogs/Blogs'
import FAQs from '../FAQs/FAQs'
import Contact from '../Contact/Contact'



function AppDev() {
  return (
    <div>
    <ServicePage  title="Flutter Development That Scales With You"
             para="Our Flutter solutions are fast, flexible, and ready for any platform — helping you reach more users with a single codebase and seamless performance." 
             image={AppDevelop}/>

    <Resources title="Flutter Development" data={[
          {title:" Flutter End Development",para:"Build fast, beautiful, and cross-platform mobile apps with Flutter. We create responsive, high-performance applications that run smoothly on both Android and iOS — all from a single codebase",image:FlutterEnd},
          {title:"Flutter For Web",para:"Create modern, responsive web apps using Flutter’s powerful UI toolkit. We build fast-loading, cross-platform websites that deliver a native-like experience — all from a single codebase",image:FlutterWeb},
          {title:"Flutter For Dekstop App",para:"Build sleek, high-performance desktop applications for Windows, macOS, and Linux using Flutter. We deliver cross-platform solutions with a native look and feel — all from one unified codebase.",image:FlutterDesk}

         ]}/>
         <PathToPerfection/>
         <Testemonial/>
         <Blogs/>
         <FAQs/>
         <Contact/>
    </div>
  )
}

export default AppDev