import React from 'react'

import image from '../images/image61.jpg'
import './Table.css'

export default function Tablebook() {
  return (
<div
  className="container-fluid text-white font"
  style={{
    background: `url(${image}) no-repeat center center / cover`,
    backgroundAttachment: "fixed",
    backgroundSize: "cover",
    padding: "60px 0"
  }}
>
          
 
  

 <div className="container">
    <div className="row">
    <div className="col-lg-12">
      <h2 className="font text-center">Book Your Table</h2>

</div>
</div>
<div className="container">
  
      <form action=""method="POST">
            
                <div className="mb-3">
                    <label for="email">Email:</label>
                    <input type="email" className="form-control" id="email" placeholder="enter email" name="email"/>
                </div>
    
    <div className="mb-3">
      <label for="name">name:</label>
      <input type="name" className="form-control" id="name" placeholder="enter name" name="name"/>
      </div>


       <div className="mb-3">
      <label for="guest">guest:</label>
      <input type="guest" className="form-control" id="guest" placeholder="guest" name="guest"/>
      </div>


      

      <div className="mb-3">
      <label for="phone">phone:</label>
      <input type="phone" className="form-control" id="phone" placeholder="enter phone" name="phone"/>
      </div>
       
 <div className="d-flex justify-content-center">
    <button type="submit" className="btn btn-warning">MAKE RESERVATION</button>
</div>

 </form>
 
 </div>
 </div>
 </div>

 
  
  );
}
