import React from 'react'
import image from '../images/chef1.jpg'
import image1 from '../images/chef2.jpg'
import image2 from '../images/chef4.jpg'
import image3 from '../images/chef3.jpg'

export default function Cheff() {
  return (
    <div className="container-fluid mt-5">
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="font text-center">OUR MASTER CHEF</h2>
        </div>
      </div>

      <div className="row text-center">
        <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
          <img src={image} className="img-fluid rounded-circle" alt="Isabella" />
          <h5 className="font text-warning mt-2">ISABELLA</h5>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
          <img src={image1} className="img-fluid rounded-circle" alt="Alexander" />
          <h5 className="font text-warning mt-2">ALAXANDER</h5>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
          <img src={image2} className="img-fluid rounded-circle" alt="Seraphina" />
          <h5 className="font text-warning mt-2">SERAPHINA</h5>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
          <img src={image3} className="img-fluid rounded-circle" alt="Sebastin" />
          <h5 className="font text-warning mt-2">SEBASTIN</h5>
        </div>
      </div>
    </div>
  )
}
