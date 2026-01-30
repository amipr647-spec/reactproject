import React from 'react'
import './About.css'
import { motion } from "framer-motion";
import image from '../images/aboutt.jpg'
import image1 from '../images/image4i.jpg'

export default function About() {
  return (
   <div class="container-fluid">
  <img 
  src={image} 
  alt="Snow" 
  style={{ width: '100%', height: 500 }} 
/>


           <motion.div
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.5 }}
  style={{ textAlign: "center", margin: "20px" }}
>

   <h2 class="centered font1 text-white">ABOUT US</h2>
   </motion.div>

   <div class="container-fluid mt-5">
      <div class="row">
        <div class="col-lg-6">

          <h4 class="about text-center text-bold">About Foodies</h4>

       
          <p class="p">Welcome to Foodies, where great food meets warm hospitality.

Founded in 2000, our restaurant is a celebration of  “modern fusion cuisine,” or “locally sourced. We believe that food is more than just a meal — it’s a way to bring people together and create lasting memories.

Our menu is crafted with passion, using only the freshest ingredients and time-honored techniques. Whether you're joining us for a casual lunch, a romantic dinner, or a special occasion, were here to make your experience unforgettable.

At fooies, we take pride in our welcoming atmosphere, attentive service, and commitment to quality in every dish we serve.

Come dine with us and discover why foodies is a favorite destination for food lovers in calicut.</p>
        </div>
         <div class="col-lg-6">
            <div class="row">
                 <div class="col-lg-6 text-center" > 
                    <img src={image1}alt="sorry"/>
                   
                </div> 
              
                
                 
            </div>

        </div>
        </div>
      </div>
      </div>
      
  )
}
