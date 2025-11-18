import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Booking.css';

const styles = [
  { id: 1, name: 'Classic Cut', price: 30 },
  { id: 2, name: 'Layered Bob', price: 40 },
  { id: 3, name: 'Shag Cut', price: 50 },
];

function Booking() {
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [time, setTime] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    // Mock payment
    alert('Payment successful!');
    navigate('/confirmation', { state: { style: selectedStyle, time, price: selectedStyle.price } });
  };

  return (
    <div className="booking">
      <h2>Book Your Appointment</h2>
      <div className="style-selection">
        <h3>Select Style</h3>
        {styles.map(style => (
          <div key={style.id}>
            <input type="radio" name="style" onChange={() => setSelectedStyle(style)} />
            {style.name} - ${style.price}
          </div>
        ))}
      </div>
      {selectedStyle && (
        <form onSubmit={handlePayment}>
          <h3>Choose Time</h3>
          <input type="datetime-local" value={time} onChange={(e) => setTime(e.target.value)} required />
          <h3>Payment</h3>
          <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required />
          <button type="submit" className="btn">Pay & Confirm</button>
        </form>
      )}
    </div>
  );
}

export default Booking;