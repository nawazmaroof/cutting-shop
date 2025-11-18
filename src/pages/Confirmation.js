import React from 'react';
import { useLocation } from 'react-router-dom';
import './Confirmation.css';

function Confirmation() {
  const location = useLocation();
  const { style, time, price } = location.state || {};

  return (
    <div className="confirmation">
      <h2>Appointment Confirmed!</h2>
      {style && (
        <div>
          <p>Style: {style.name}</p>
          <p>Time: {new Date(time).toLocaleString()}</p>
          <p>Price: ${price}</p>
        </div>
      )}
      <p>Thank you for choosing The Cutting Shop!</p>
    </div>
  );
}

export default Confirmation;