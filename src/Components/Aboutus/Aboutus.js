import React from 'react'
import image from '../images/image4i.jpg'
import './Aboutus.css'

export default function Aboutus() {
  return (
   <div className="container img-fluid about-container">
        <div className="row">
            <div className="col-lg-6">
                <h2 className="text-center font ">About us</h2>
                <p className="p ">Welcome to Foodies, where great food meets warm hospitality.

Founded in 2000, our restaurant is a celebration of  “modern fusion cuisine,” or “locally sourced. We believe that food is more than just a meal — it’s a way to bring people together and create lasting memories.

Our menu is crafted with passion, using only the freshest ingredients and time-honored techniques. Whether you're joining us for a casual lunch, a romantic dinner, or a special occasion, were here to make your experience unforgettable.

At fooies, we take pride in our welcoming atmosphere, attentive service, and commitment to quality in every dish we serve.

Come dine with us and discover why foodies is a favorite destination for food lovers in calicut.</p>
            </div>
            
            <div className="col-lg-6">
              <img src={image}alt='..' style={{width:'100%'}}/>

              
            </div>
        </div>
        </div>
   
    
  )
}
