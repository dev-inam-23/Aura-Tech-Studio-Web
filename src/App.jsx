import { react } from 'react'
import Home from './Components/Home/Home'
import { Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import HeroServiceSection from './Components/Service/HeroServiceSection'
import WebDev from './Components/Service/WebDev'
import AppDev from './Components/Service/AppDev'
import AIsolution from './Components/Service/AI solution'
import Portfolio from './Components/Portfolio/Portfolio'
import AboutMain from './Components/About/AboutMain'
import ContactHeader from './Components/Contact/ContactHeader'
import BlogMain from './Components/Blogs/BlogMain'






function App() {
  

  return (
  <>
      <Navbar/>

  <Routes>
    <Route path='/' element={  <Home/>}/>
        

    <Route path='/heroServiceSection' element={<HeroServiceSection/>}/>
        <Route path='/WebDevelopment' element={<WebDev/>}/> 
             <Route path='/AppDevelopment' element={<AppDev/>}/>
                          <Route path='/AIsolution' element={<AIsolution/>}/>
                          <Route path='/Portfolio' element={<Portfolio/>}/>
                          <Route path='/AboutMain' element={<AboutMain/>}/>
                          <Route path='/ContactHeader' element={<ContactHeader/>}/>
                          <Route path='/BlogMain' element={<BlogMain/>}/>

                          


    
  </Routes>
  <Footer/>
  </>
  )
}

export default App
