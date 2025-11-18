import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footprint">
        <h3>Site Footprint</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/booking">Book Appointment</a></li>
          <li><a href="#contact">Contact Us</a></li>
          <li><a href="#reviews">Reviews</a></li>
        </ul>
      </div>
      <div className="copyright">
        &copy; 2023 The Cutting Shop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;