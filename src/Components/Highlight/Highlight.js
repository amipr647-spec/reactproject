import React from 'react';
import { motion } from 'framer-motion';
import './Highlight.css';
import image from '../images/backk.jpg';

export default function Highlight() {
  return (
    <div className="container-fluid">
      {/* Section */}
      <div className="position-relative text-center">
        {/* Background Image */}
        <img
          src={image}
          className="img-fluid w-100"
          style={{ height: '350px', objectFit: 'cover' }}
          alt="Highlight"
        />

        {/* Centered Text */}
        <div className="position-absolute top-50 start-50 translate-middle text-white px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 5.5 }}
            style={{ textAlign: 'center', margin: '20px' }}
          >
            <h2 className="fw-bold text-dark">Our Highlight</h2>
            <p className="mx-auto text-dark" style={{ maxWidth: '800px' }}>
              Experience the taste of modern fusion cuisine, crafted with passion and served with love.
              Come join us and make every meal a memory. With soft lighting, cozy seating, and soulful music,
              our restaurant offers an inviting atmosphere for every occasion. Whether it’s a casual hangout,
              a family dinner, or a romantic evening, the setting makes every moment unforgettable.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
