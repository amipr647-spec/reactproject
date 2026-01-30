import React from 'react'
import './Menu.css'

import image from '../images/image6i.jpg'
import image1 from '../images/burger.jfif'
import image2 from '../images/snack.jpg'
import image3 from '../images/vada.webp'
import image4 from '../images/shh.webp'



export default function Menu() {
  return (
    <div
      style={{
        background: `url{image}) no-repeat center center / cover`,
        backgroundAttachment: "fixed",
        opacity: 0.95,
        padding: "60px 0"
      }}
    >
      <div className="container">
    <div className="row">
    <div className="col-lg-12">
      <h2 className="font text-center">Today Special Menu</h2>

</div>
</div>

        <div className="row">
          {/* Card 1 */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header p-0">
                <img src={image1}
                  className="img-fluid zoom"
                  style={{ width: "100%", height: "200px", objectFit: "cover" }}
                  alt="Burger"
                />
              </div>
              <div className="card-body">
                <p>
                  In the world of food, few items command attention like the
                  burger. It is more than a meal — it’s a symbol.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header p-0">
                <img
                  src={image2}
                  className="img-fluid zoom"
                  style={{ width: "100%", height: "200px", objectFit: "cover" }}
                  alt="Soup"
                />
              </div>
              <div className="card-body">
                <p>
                  Few foods offer comfort like a bowl of soup. It is warmth,
                  memory, and nourishment.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header p-0">
                <img
                  src={image3}
                  className="img-fluid zoom"
                  style={{ width: "100%", height: "200px", objectFit: "cover" }}
                  alt="Bread"
                />
              </div>
              <div className="card-body">
                <p>
                  Bread is more than food — it is history, culture, and comfort.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header p-0">
                <img
                  src={image4}
                  className="img-fluid zoom"
                  style={{ width: "100%", height: "200px", objectFit: "cover" }}
                  alt="Pasta"
                />
              </div>
              <div className="card-body">
                <p>
                  Pasta is simplicity elevated to perfection when done right.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


