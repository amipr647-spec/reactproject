import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <section
      style={{
        backgroundColor: '#000',
        color: 'white',
        padding: '50px',
      }}
    >
      <div className="container">
        <div className="row text-start">

          {/* ABOUT US */}
          <div className="col-md-3 col-sm-6 mb-4">
            <h5 className="text-warning font mb-3 text-center">ABOUT US</h5>
            <p className="small text-white-50">
              We are one of the best food destinations in Kozhikode, Kerala. We serve delicious, fresh, and hygienic dishes made with love to satisfy every craving.
            </p>
          </div>

          {/* CONTACT US */}
          <div className="col-md-3 col-sm-6 mb-4">
            <h5 className="text-warning font mb-3">CONTACT US</h5>
            <ul className="list-unstyled small text-white-50">
              <li><i className="fa-solid fa-location-dot text-success me-2"></i>Kozhikode, Kerala, 675432</li>
              <li><i className="fa-solid fa-phone text-success me-2"></i>9845234169</li>
              <li><i className="fa-solid fa-envelope text-success me-2"></i>foodies@gmail.com</li>
            </ul>
          </div>

          {/* OPEN HOURS */}
          <div className="col-md-3 col-sm-6 mb-4">
            <h5 className="text-warning font mb-3">OPEN HOURS</h5>
            <ul className="list-unstyled small text-white-50">
              <li>Monday - Friday : 8AM - 5PM</li>
              <li>Saturday : 12AM - 5PM</li>
              <li>Sunday : Closed</li>
            </ul>
          </div>

          {/* RESERVATIONS */}
          <div className="col-md-3 col-sm-6 mb-4">
            <h5 className="text-warning font mb-3">RESERVATIONS</h5>
            <ul className="list-unstyled small text-white-50">
              <li><i className="fa-solid fa-phone text-success me-2"></i>9845234169</li>
              <li><i className="fa-solid fa-envelope text-success me-2"></i>foodies@gmail.com</li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <hr style={{ borderColor: "rgba(255,255,255,0.2)" }} />

        <div className="text-center mt-3 small text-white-50">
          © 2025 <span className="text-warning fw-bold">FOODIES</span>. All Rights Reserved
        </div>

      </div>
    </section>
  );
}

