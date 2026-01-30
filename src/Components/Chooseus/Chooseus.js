

import React from 'react'
import image from '../images/foods3.jpg'
import image1 from '../images/foods4.jpg'
import image2 from '../images/foods2.jpg'
import image3 from '../images/foods5.jpg'

import image4 from '../images/logoo3.jpg'
import image5 from '../images/logoo2.jpg'
import image6 from '../images/logoo1.jpg'

import { motion } from "framer-motion";


export default function Chooseus() {
  return (
    <div class="container mt-5">
          <div class="row">
            <div class="col-lg-12">
              <h2 class="font text-center">Why Choose Us</h2>
              <p class="text-center">We are committed to serving fresh, hygienic, and flavorful dishes prepared with the finest ingredients, ensuring top-notch quality in every bite. Experience the taste that brings people together.</p>
            </div>
          </div>
        
        
         <div class="container img-fluid">
          <div class="row">
            <div class="col-lg-3">
              <motion.path
               animate={{ pathLength: 1 }}
               transition={{ duration: 2, type: "tween" }}>
              <img src={image}class="zoom" style={{width:"100%",height:"300px"}}/>
              </motion.path>
            </div>
            <div class="col-lg-3">
                <img src={image1}class="zoom" style={{width:"100%",height:"300px"}}/>
            </div>
            <div class="col-lg-3">
             <img src={image2}class="zoom" style={{width:"100%",height:"300px"}}/>
            </div>
            <div class="col-lg-3">
              <img src={image3}class="zoom" style={{width:"100%",height:"300px"}}/>
            </div>
          </div>
         </div>

       <div class="container mt-5">
    
    
    <div class="row">
        <div class="col-lg-4">
            <img src={image4}class="mx-auto d-block" style={{width:"80px"}} />
            <h5 class="font text-center">Fresh ingredient</h5>
            <p class="text-center">
                Prepared with handpicked ingredients every day to serve you the best taste and quality.
            </p>
        </div>  

        <div class="col-lg-4">
           <img src={image5}class="mx-auto d-block" style={{width:"80px"}} />
            <h5 class=" font text-center ">Creative chef</h5>
            <p class="  text-center">
                 Our chefs blend creativity and passion to bring you unique flavors in every dish.
            </p>
        </div>  
    


        
        

       
                
                

          
        <div class="col-lg-4">
            <img src={image6}class="mx-auto d-block" style={{width:"80px"}} />
            <h5 class="font text-center">Tasty meals</h5>
            <p class="text-center">
                Enjoy delicious meals cooked with the perfect balance of taste and freshness.
            </p>
        </div>  
  </div>
       
       </div>
    </div>
  )
}
