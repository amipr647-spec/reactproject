import React from 'react'

import './Menu.css'


import images from '../images/menuu.jpg'
import image from '../images/chicken tikka.jpg'
import image1 from '../images/honey.jpg'
import image2 from '../images/theriyakki.jpg'
import image3 from '../images/Bulgogi.jpg'
import image4 from '../images/garlic.jpg'
import image5 from '../images/chilli.jpg'

import image6 from '../images/orange.jpg'
import image7 from '../images/lime.jpg'
import image8 from '../images/strawberry.jpg'
import image9 from '../images/hibiscus.jpg'
import image10 from '../images/grapes.jpg'
import image11 from '../images/pinapple.jpg'

import image12 from '../images/black.jpg'
import image13 from '../images/red.jpg'
import image14 from '../images/whiteforest.jpg'
import image15 from '../images/choclate.jpg'
import image16 from '../images/oreocake.jpg'
import image17 from '../images/redvelvet.jpg'

import image18 from '../images/kitkat.jpg'
import image19 from '../images/cocunut.jpg'
import image20 from '../images/mango.jpg'
import image21 from '../images/oreo.jpg'
import image22 from '../images/avacado.jpg'
import image23 from '../images/pinappile shke.jpg'


export default function Menu() {
  return (
    <div className="container-fluid p-0">

      {/* Banner Image */}
      <div style={{ position: "relative" }}>
        <img
          src={images}
          alt="menu"
          style={{ width: "100%", height: "500px", display: "block" }}
        />
        <h2 className="centered text-white font1" style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          margin: 0
        }}>
          OUR MENU
        </h2>
      </div>

      {/* Qualities Section */}
      <div className="container-fluid menu-banner my-3">
        <div className="row">
          <div className="col-lg-12">
            <h5 className="font text-center">---Qualities in each dish---</h5>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image} className="rounded-circle" style={{ width: '100px' }} alt="Chicken Tikka" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Chicken Tikka-----------</h5>
            <h6 className="font text-secondary">Chicken/italian</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image1} className="rounded-circle" style={{ width: '100px' }} alt="Honey Chicken" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Honey chicken-----------</h5>
            <h6 className="font text-secondary">Chicken/italian</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$65</span>
          </div>
        </div>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image2} className="rounded-circle" style={{ width: '100px' }} alt="Teriyaki Chicken" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Teriyaki Chicken-----------</h5>
            <h6 className="font text-secondary">Chicken/italian</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$60</span>
          </div>

          <div className="col-md-2">
            <img src={image3} className="rounded-circle" style={{ width: '100px' }} alt="Bulgogi Chicken" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Bulgogi Chicken-----------</h5>
            <h6 className="font text-secondary">Chicken/italian</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>
        </div>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image4} className="rounded-circle" style={{ width: '100px' }} alt="Garlic Chicken" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Garlic Chicken-----------</h5>
            <h6 className="font text-secondary">Chicken/italian</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image5} className="rounded-circle" style={{ width: '100px' }} alt="Chilli Chicken" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Chilli Chicken-----------</h5>
            <h6 className="font text-secondary">Chicken/italian</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>
        </div>
      </div>

      {/* Drinks Section */}
      <div className="container-fluid">
        <h2 className="text-dark text-center font mb-4">SPECIAL DRINKS</h2>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image6} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Orange" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Orange---------------------</h5>
            <h6 className="font text-secondary">Fresh and tangy with rich vitamin C.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image7} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Lime" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Lime---------------------</h5>
            <h6 className="font text-secondary">Zesty and perfect for a fresh boost.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$25</span>
          </div>
        </div>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image8} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Strawberry--------------------</h5>
            <h6 className="font text-secondary">Sweet, juicy and refreshing.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image9} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Hibiscus" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Hibiscus---------------------</h5>
            <h6 className="font text-secondary">Floral, cooling and refreshing.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$35</span>
          </div>
        </div>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image10} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Grapes" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Grapes---------------------</h5>
            <h6 className="font text-secondary">Naturally sweet and energizing.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image11} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Pineapple" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Pineapple---------------------</h5>
            <h6 className="font text-secondary">Tropical flavour with a zest twist.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$65</span>
          </div>
        </div>
      </div>

      {/* Dessert Section */}
      <div className="container img-fluid">
        <h2 className="text-center text-dark font mb-4">OUR DESSERT</h2>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image12} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Black Forest" />
          </div>
          <div className="col-md-3">
            <h5 className="font">BlackForest-------------------</h5>
            <h6 className="font text-secondary">Rich chocolate with whipped cream.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image13} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Red Velvet" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Redvelvet---------------------</h5>
            <h6 className="font text-secondary">Smooth, velvety and perfectly sweet.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$65</span>
          </div>
        </div>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image14} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="White Forest" />
          </div>
          <div className="col-md-3">
            <h5 className="font">WhiteForest------------------</h5>
            <h6 className="font text-secondary">Soft vanilla layers with a cherry twist.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image15} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Chocolate" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Chocolate---------------------</h5>
            <h6 className="font text-secondary">Classic indulgence for every chocolate lover.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$65</span>
          </div>
        </div>
      </div>

      <div className="container img-fluid mb-4">
        <div className="row align-items-center">
          <div className="col-md-2">
            <img src={image16} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Oreo" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Oreo---------------------</h5>
            <h6 className="font text-secondary">Crunchy cookies blended with creamy delight.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$45</span>
          </div>

          <div className="col-md-2">
            <img src={image17} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />
          </div>
          <div className="col-md-3">
            <h5 className="font">Strawberry--------------------</h5>
            <h6 className="font text-secondary">Sweet and fruity layers with fresh strawberry.</h6>
          </div>
          <div className="col-md-1">
            <span className="price">$65</span>
          </div>
        </div>
      </div>

      {/* shakes */}

      <div class="container img-fluid">
  

   <h2 class="text-center text-dark font">OUR SHAKES</h2>
     </div>
    
  
   {/* <!-- first --> */}
    <div class="container img-fluid">
    <div class="row">
        <div class="col-md-2 ">
                   <img src={image18} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />

        </div>
        <div class="col-md-3">
            <h5 class="font ">Kitkat---------------------</h5>
            <h6 class="font text-secondary">Crunchy choclate shake delight./</h6>
        </div>
        <div class="col-md-1">
             <span class="price">$60</span>
        </div>
         <div class="col-md-2 ">
                   <img src={image19} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />

        </div>
        <div class="col-md-3">
            <h5 class="font ">Cocunut---------------------</h5>
            <h6 class="font text-secondary">Cool and creamy topical sip.</h6>
        </div>
        <div class="col-md-1">
             <span class="price">$65</span>
        </div>
        
        
        

      </div>
    </div>
   
    
    {/* <!-- second --> */}
       <div class="container img-fluid">
    <div class="row">
        <div class="col-md-2 ">
                   <img src={image20} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />

        </div>
        <div class="col-md-3">
            <h5 class="font ">Mango---------------------</h5>
            <h6 class="font text-secondary">Sweet,juicy summer freshness.</h6>
        </div>
        <div class="col-md-1">
             <span class="price">$60</span>
        </div>
         <div class="col-md-2 ">
        <img src={image21} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />

        </div>
        <div class="col-md-3">
            <h5 class="font ">Oreo---------------------</h5>
            <h6 class="font text-secondary">Cookies blended into creamy shake.</h6>
        </div>
        <div class="col-md-1">
             <span class="price">$60</span>
        </div>
        
        
        

      </div>
    </div>
    
{/* <!-- third --> */}
  <div class="container img-fluid">
    <div class="row">
        <div class="col-md-2 ">
      <img src={image22} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />

        </div>
        <div class="col-md-3">
            <h5 class="font ">Avacado---------------------</h5>
            <h6 class="font text-secondary">Smooth,rich,and healthy treat.</h6>
        </div>
        <div class="col-md-1">
             <span class="price">$70</span>
        </div>
         <div class="col-md-2 ">
       <img src={image23} className="rounded-circle" style={{ width: "100px", height: "100px" }} alt="Strawberry" />

        </div>
        <div class="col-md-3">
            <h5 class="font ">Pinapple---------------------</h5>
            <h6 class="font text-secondary">Tangy topical.</h6>
        </div>
        <div class="col-md-1">
             <span class="price">$70</span>
        </div>
        
        
        

      </div>
    </div>
 </div>
    
  )
}
