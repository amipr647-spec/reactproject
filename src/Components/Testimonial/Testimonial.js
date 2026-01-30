import React from 'react';
import './Testimonial.css';

import image from '../images/client.jpg';
import image1 from '../images/client1.jpg';
import image2 from '../images/client2.jpg';

export default function Testimonial() {
  return (
    <section className="testimonial text-center">
      <div className="container">
        <h2 className="heading white-heading">Testimonial</h2>

        <div
          id="testimonial4"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >
          <div className="carousel-inner">

            <div className="carousel-item active">
              <div className="testimonial4_slide">
                <img src={image} alt="Client 1" />
                <p>Food was absolutely delicious! The flavors were authentic, and the service was quick. Definitely one of the best dining experiences I’ve had in a long time!....</p>
                 <h4>Anand Varghese</h4>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial4_slide">
                <img src={image1} alt="Client 2" />
                <p>The ambiance is beautiful and family-friendly. I loved the biriyani—perfectly cooked and full of flavor. Will definitely visit again!.</p>
                        <h4>Nisha Thomas</h4>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial4_slide">
                <img src={image2} alt="Client 3" />
              <p>Excellent hospitality and superb taste. The grilled chicken was juicy, and the desserts were amazing. Highly recommended!.</p>
                        <h4> Rahul Menon</h4>
              </div>
            </div>

          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonial4"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonial4"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>
      </div>
    </section>
  );
}
