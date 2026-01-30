import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Carosal from '../Components/Carosal/Carosal'
import Aboutus from '../Components/Aboutus/Aboutus'
import Highlight from '../Components/Highlight/Highlight'
import Menu from '../Components/Menu/Menu'
import Gallery from '../Components/Gallery/Gallery'
import Tablebook from '../Components/Tablebook/Tablebook'
import Testimonial from '../Components/Testimonial/Testimonial'
import Footer from '../Components/Footer/Footer'

export default function Home() {
  return (
    <div>
         <Navbar/>
        <Carosal/>
        <Aboutus/>
        <Highlight/>
        <Menu/>
        <Gallery/>
        <Tablebook/>
        <Testimonial/>
        <Footer/> 
    </div>
  )
}
