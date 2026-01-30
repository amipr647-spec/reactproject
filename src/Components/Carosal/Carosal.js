import React from 'react'
import './Carosal.css'

import { motion } from "framer-motion";



import image from '../images/image1i.jpg'
import image1 from '../images/image2i.jpg'
import image2 from '../images/image3i.jpg'


export default function Carosal() {
  return (

    <div className="container-fluid">
   <div id="demo" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-indicators">
            <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="1" ></button>
            <button type="button" data-bs-target="#demo" data-bs-slide-to="2" ></button>
              

        </div> 

        <div className="carousel-inner">
            <div className="carousel-item active">
  <img src={image} alt="Los Angeles" className="d-block" style={{width:'100%',height:'650px'}}/>
 

  <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
    
           <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 3.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
     <h2 className="font1">Welcome to Foodies</h2>  
   
    <h5 className="text-center font2">For Every Meals Tell a Story</h5> 
  
</motion.div>

   
    
  </div>
</div>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script>
  AOS.init();
</script>
<div className="carousel-item">
   <img src={image1} alt="Los Angeles" className="d-block" style={{width:'100%',height:'650px'}}/>

  <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
     <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
    <h2 className="font1">Welcome to Foodies</h2>
    
     <h5 className="text-center font2">For Every Meals Tell a Story</h5>
    </motion.div>
  </div>
</div>

<div className="carousel-item">
   <img src={image2} alt="Los Angeles" className="d-block" style={{width:'100%',height:'650px'}}/>

  <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
        <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 5.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
    <h2 className="font1">Welcome to Foodies</h2>
    
     <h5 className="text-center font2">For Every Meals Tell a Story</h5>
    </motion.div>
  </div>
</div>



        <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
        </button>
         <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
        </button>
        
    </div>
    </div>
       
        </div>
 
    
  )
}


