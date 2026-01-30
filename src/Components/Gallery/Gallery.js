import React from 'react'

import { motion } from "framer-motion";

import image from '../images/gallery1.jpg'
import image1 from '../images/gallery2.jpg'
import image2 from '../images/gallery3.jpg'
import image3 from '../images/gallery4.jpg'
import image4 from '../images/gallery5.jpg'
import image5 from '../images/gallery6.jpg'
import image6 from '../images/gallery7.jpg'
import image7 from '../images/gallery8.jpg'
import image8 from '../images/gallery9.jpg'


export default function Gallery() {
  return (
//    <!-- gallery --> 
 <div className="container-fluid">
  <div className="row">
    <div className="col-lg-12">
      <h2 className="font text-center">OUR GALLERY</h2>

</div>
</div>



<div className="container">
  <div className="row ">
    <div className="col-sm-4 text-center">
   <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>

       <img src={image} className="rounded-circle" style={{width:'230px'}}/> 
       <h6 className="font">SANDWHICH</h6>
     </motion.div>

     
       
      </div>

    
   <div className="col-sm-4 text-center">
    <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
  <img src={image1} className="rounded-circle mx-auto d-block mb-2" style={{width:'230px'}}/>  
  <h6 className="font mb-1">BURGER</h6>
 </motion.div>
</div>

    <div className="col-sm-4 text-center">
      <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>

       <img src={image2} className="rounded-circle" style={{width:'230px'}}/> 
      <h6 className="font text-center">SHAWARMMA</h6>
       
    </motion.div>
   
  </div>

  <div className="row ">
    <div className="col-sm-4 text-center">
      <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
      <img src={image3} className="rounded-circle" style={{width:'230px'}}/> 
          <h6 className="font"> CARAMAL SHAKES</h6>
       </motion.div>
    </div>
    <div className="col-sm-4 text-center">
      <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
       <img src={image4} className="rounded-circle" style={{width:'230px'}}/> 
          <h6 className="font">COLDCOFFEE</h6>
       </motion.div>
    </div>
    <div className="col-sm-4 text-center">
          <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
     <img src={image5} className="rounded-circle" style={{width:'230px',Height:'230'}}/> 
          <h6 className="font">MIXEDFRUIT</h6>
      
     </motion.div>
     
  </div>
  </div>
   <div className="row g-3 ">
    <div className="col-sm-4 text-center">
       <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 2.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
      <img src={image6} className="rounded-circle" style={{width:'230px'}}/> 
      <h6 className="font">STRAWBERRY</h6>
       </motion.div>
    </div>
    <div className="col-sm-4 text-center">
            <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 2.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
     <img src={image7} className="rounded-circle" style={{width:'230px'}}/>
      <h6 className="font">CHOCOLATE</h6>
      </motion.div>
    </div>
    <div className="col-sm-4 text-center">
                <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 2.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>
      <img src={image8} className="rounded-circle" style={{width:'230px'}}/>
      <h6 className="font">REDVELVET</h6>
       </motion.div>
    </div>
  </div> 
</div>
</div>

</div>


  );
}
