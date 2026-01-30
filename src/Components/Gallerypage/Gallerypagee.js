import React from 'react'

import './Gallerypagee.css'


import image from '../images/galleryy.jpg'
import image1 from '../images/snack1.jpg'
import image2 from '../images/snack2.jpg'
import image3 from '../images/snack3.jpg'
import image4 from '../images/snack4.jpg'


import image5 from '../images/snack5.jpg'
import image6 from '../images/snack6.jpg'
import image7 from '../images/snack7.jpg'
import image8 from '../images/snack8.jpg'


import image9 from '../images/snack9.jpg'
import image10 from '../images/snack10.jpg'
import image11 from '../images/snack11.jpg'
import image12 from '../images/snack12.jpg'

import image13 from '../images/drink1.jpg'
import image14 from '../images/drink2.jpg'
import image15 from '../images/drink3.jpg'
import image16 from '../images/drink4.jpg'

import image17 from '../images/drink5.jpg'
import image18 from '../images/drink6.jpg'
import image19 from '../images/drink7.jpg'
import image20 from '../images/drink8.jpg'













export default function Gallerypagee() {
  return (
   
     <div className="container-fluid">
  <img src={image} alt="Snow" style={{width:'100%',height:'500px'}}/>
   <h2 className="centered font1 text-white">OUR GALLERY</h2>
   


 <div className="row">
    <h2 className="font text-center ">Our Snacks Gallery</h2>
    
    <p className="">At our restaurant, snacks are more than just quick bites – they are little bursts of happiness! From crispy and crunchy treats to soft and savory delights, every snack is made fresh with the finest ingredients. Whether you’re craving something spicy, tangy, or light, our variety of snacks is crafted to satisfy every mood and taste. Perfect for tea-time, sharing with friends, or enjoying as a starter before your meal.</p>
</div>

  

  {/* <!-- first row --> */}
   <div className="container img-fluid">
    <div className="row">
        <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image1}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">TACOS</h5></div>
               

            </div>
        </div>

            <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image2}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">NACHOS</h5></div>
               

            </div>
        </div>

         <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image3}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">SHAWARMMA</h5></div>
               

            </div>
        </div>

        <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image4}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">PANEER CUTLET</h5></div>
               

            </div>
        </div>
    
   </div>
   </div>
   

   {/* <!-- secondrow --> */}

   <div className="container img-fluid">
    <div className="row">
        <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image5}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">CHEES BREAD</h5></div>
               

            </div>
        </div>

            <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image6}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">CHEESE BUN</h5></div>
               

            </div>
        </div>

         <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image7}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">LOADEDPOTATO</h5></div>
               

            </div>
        </div>

        <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image8}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">MOMMOS</h5></div>
               

            </div>
        </div>
    
   </div>
   </div>

   {/* <!-- thirdrow --> */}

   <div className="container img-fluid">
    <div className="row">
        <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image9}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">CHEES BREAD</h5></div>
               

            </div>
        </div>

            <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image10}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">CHEESE BUN</h5></div>
               

            </div>
        </div>

         <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image11}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">LOADEDPOTATO</h5></div>
               

            </div>
        </div>

        <div className="col-lg-3">
            <div className="card">

                <div className="card-header"><img src={image12}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div className="card-body"><h5 className="font text-center">MOMMOS</h5></div>
               

            </div>
        </div>
    
   </div>
   </div>

   {/* shakegallery */}
    <div class="container img-fluid">
    <div class="row">
        <h2 class="font text-center">Our Drinks Gallery</h2>
        <p>Quench your thirst with our refreshing range of drinks! From freshly squeezed juices and creamy milkshakes to energizing mocktails and chilled soft beverages, every sip is crafted to keep you cool and refreshed. Whether you prefer something sweet, fizzy, or healthy, our drinks menu has the perfect choice to complement your meal and brighten your day.</p>
    </div>
  </div>

   <div class="container img-fluid">
    <div class="row">
        <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image13}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center">AVACADO </h5></div>
               

            </div>
        </div>

            <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image14}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center"> MANGO</h5></div>
               

            </div>
        </div>

         <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image15}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center">WATERMELON</h5></div>
               

            </div>
        </div>

        <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image16}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center">STRAWBERRY</h5></div>
               

            </div>
        </div>
    
   </div>
   </div>

  {/* <!-- second --> */}
  

 <div class="container img-fluid">
    <div class="row">
        <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image17}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center">PINAPPLE </h5></div>
               

            </div>
        </div>

            <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image18}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center"> GRAPES</h5></div>
               

            </div>
        </div>

         <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image19}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center">BANANA</h5></div>
               

            </div>
        </div>

        <div class="col-lg-3">
            <div class="card">

                <div class="card-header"><img src={image20}className="zoom" style={{width:"220px",height:"200px"}}/></div>
                <div class="card-body"><h5 class="font text-center">DRAGON</h5></div>
               

            </div>
            </div>
            </div>
            </div>
            </div>
           
        
    
   
   

   
   
   
   




  )
}
