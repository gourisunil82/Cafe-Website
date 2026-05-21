import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      {/* LEFT SIDE: About Text + Reviews + Drink of the Month + Quote */}
      <div className="about-left">
        <div className="about-text">
          <h1>About Us</h1>
          <hr />
          <p>
            At Caffe Sera, we believe that a great cup of coffee is more than a drink — it’s a moment, a mood, a meeting place. Nestled in the heart of the city, our café was created as a space where people could slow down, savor rich flavors, and connect — with themselves or with others.
            <br /><br />
            Inspired by the Italian word "sera" meaning evening, our name reflects our love for warm, lingering moments after sunset. Whether you’re here for a morning espresso, an afternoon pastry, or an evening conversation over cappuccino, Caffe Sera is your cozy corner of calm.
          </p>
        </div>

        <div className="customer-reviews">
          <h2>What Our Customers Say</h2>

          <div className="review-card">
            <p>"Cozy vibe, excellent coffee, and super friendly staff!"</p>
            <h4>- Karthik</h4>
          </div>

          <div className="review-card">
            <p>"The hazelnut latte was just perfect. Loved the ambience!"</p>
            <h4>- Meera S.</h4>
          </div>

          <div className="review-card">
            <p>"My go-to café after work. Calm, clean, and comforting."</p>
            <h4>- Rahul V.</h4>
          </div>
        </div>
            <div className="signature-drink">
    <h3>☕ Drink of the Month</h3>
    <p><strong>Vanilla Almond Cold Brew</strong></p>
    <p>Rich, refreshing, with a hint of nutty sweetness. Perfect for summer evenings!</p>
  </div>
        

        <div className="coffee-quote">
          <blockquote>"Coffee is a hug in a mug."</blockquote>
          <p>- Caffe Sera</p>
        </div>
      </div>

      {/* RIGHT SIDE: Image */}
      <div className="about-right">
  <div className="about-image">
    <img
      src="https://images.pexels.com/photos/2193600/pexels-photo-2193600.jpeg?auto=compress&cs=tinysrgb&w=600"
      alt="Caffe Sera"
    />
    <div className='about-image2'> <img
      src="https://images.pexels.com/photos/30243616/pexels-photo-30243616/free-photo-of-close-up-of-freshly-ground-coffee-beans-in-a-cafe.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      alt="img-2"
    /></div>
    
  </div>

  
</div>
    </div>
  );
}

export default About;