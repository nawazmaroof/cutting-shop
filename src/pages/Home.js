import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const styles = [
  { id: 1, name: 'Classic Cut', price: 30, img: 'https://via.placeholder.com/300x200?text=Classic+Cut', desc: 'Timeless short style.' },
  { id: 2, name: 'Layered Bob', price: 40, img: 'https://via.placeholder.com/300x200?text=Layered+Bob', desc: 'Modern layered look.' },
  { id: 3, name: 'Shag Cut', price: 50, img: 'https://via.placeholder.com/300x200?text=Shag+Cut', desc: 'Edgy, textured style.' },
  // Add more as needed
];

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to The Cutting Shop</h1>
        <p>Book your perfect haircut today!</p>
        <Link to="/booking" className="btn">Book Now</Link>
      </section>
      <section className="gallery">
        <h2>Hair Cutting Styles</h2>
        <div className="styles-grid">
          {styles.map(style => (
            <div key={style.id} className="style-card">
              <img src={style.img} alt={style.name} />
              <h3>{style.name}</h3>
              <p>{style.desc}</p>
              <p>Price: ${style.price}</p>
              <Link to="/booking" className="btn">Choose This</Link>
            </div>
          ))}
        </div>
      </section>
      <section className="reviews">
        <h2>Customer Reviews</h2>
        <p>"Amazing service! Highly recommend." - Jane D.</p>
        <p>"Best haircut ever!" - John S.</p>
      </section>
      <section className="newsletter">
        <h2>Subscribe to Our Newsletter</h2>
        <input type="email" placeholder="Enter your email" />
        <button className="btn">Subscribe</button>
      </section>
    </div>
  );
}

export default Home;