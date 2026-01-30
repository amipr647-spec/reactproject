import React from 'react'

import image from '../images/contactt.jpg'
import image1 from '../images/bg.jpg'

export default function Contactpagee() {
  return (
    <div className="container-fluid" style={{ marginBottom: '100px' }}> 
      <img src={image} alt="Snow" style={{ width: '100%', height: '500px' }} />
      <h2 className="centered font1 text-white">CONTACT</h2>

      <div className="container-fluid" style={{ marginBottom: '100px' }}>
        <h2 className="font text-center">GET IN TOUCH</h2>
        <p className="text-center">
          Book your table today for those special moments. Call us, send a message, or simply drop by
        </p>

        <div
          className="container-fluid"
          style={{
            background: `url(${image1}) no-repeat center center fixed`,
            backgroundSize: "cover",
            padding: "60px 0",
            position: "relative"
          }}
        >
          {/* Overlay using a semi-transparent div */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.4)",
              zIndex: 1
            }}
          ></div>

          <div className="container" style={{ position: "relative", zIndex: 2 }}>
            <div className="row g-4">
              {/* GET IN TOUCH */}
              <div className="col-lg-6">
                <h2 className="font text-center text-white">GET IN TOUCH</h2>
                <br /> {/* self-closing in JSX */}

                <form 
                  action="#" 
                  className="shadow-sm p-4 rounded" 
                  style={{ backgroundColor: "lightgrey", maxWidth: "400px", margin: "auto" }}
                >
                  <div className="mb-3">
                    <label htmlFor="name" style={{ color: "#333" }}>Name:</label>
                    <input type="text" className="form-control" id="name" placeholder="Enter name" name="name"/>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" style={{ color: "#333" }}>Email:</label>
                    <input type="email" className="form-control" id="email" placeholder="Enter email" name="email"/>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="subject" style={{ color: "#333" }}>Subject:</label>
                    <input type="text" className="form-control" id="sub" placeholder="Subject" name="subject"/>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" style={{ color: "#333" }}>Message:</label>
                    <textarea className="form-control" id="msg" placeholder="Message" name="msg" rows="4"></textarea>
                  </div>

                  <div className="d-flex justify-content-center">
                    <button type="submit" className="btn btn-warning">SEND MESSAGE</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
