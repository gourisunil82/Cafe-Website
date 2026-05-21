import React from 'react';
import './Menu.css';

function Menu() {
  return (
    <div className="menu-container">
      <h1>Our Menu</h1>
      <p className="menu-subtitle">Freshly brewed, lovingly served</p>

      {/* Coffee Section */}
      <div className="menu-section">
        <h2>☕ Coffee</h2>
        <img
          src="https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="Coffee"
          className="menu-image"
        />
        <ul>
          <li><span>Espresso</span><span>₹80</span></li>
          <li><span>Americano</span><span>₹100</span></li>
          <li><span>Cappuccino</span><span>₹120</span></li>
          <li><span>Latte</span><span>₹130</span></li>
        </ul>
      </div>

      {/* Beverages Section */}
      <div className="menu-section">
        <h2>🍵 Beverages</h2>
        <img
          src="https://images.pexels.com/photos/1656431/pexels-photo-1656431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Beverages"
          className="menu-image"
        />
        <ul>
          <li><span>Green Tea</span><span>₹90</span></li>
          <li><span>Hot Chocolate</span><span>₹130</span></li>
          <li><span>Chai Latte</span><span>₹100</span></li>
          <li><span>Iced Coffee</span><span>₹140</span></li>
        </ul>
      </div>

      {/* Drink of the Month */}
      <div className="menu-section highlight">
        <h2>🌟 Drink of the Month</h2>
        <img
          src="https://images.pexels.com/photos/15756422/pexels-photo-15756422/free-photo-of-iced-coffee-on-a-table-in-a-cafe.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Vanilla Almond Cold Brew"
          className="menu-image"
        />
        <ul>
          <li><span>Vanilla Almond Cold Brew</span><span>₹160</span></li>
        </ul>
        <p className="highlight-note">Rich, refreshing, and nutty. Perfect for summer evenings!</p>
      </div>

      {/* Desserts Section */}
      <div className="menu-section">
        <h2>🍰 Desserts</h2>
        <img
          src="https://images.pexels.com/photos/15106329/pexels-photo-15106329/free-photo-of-delicious-chocolate-cake-on-black-plate.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Desserts"
          className="menu-image"
        />
        <ul>
          <li><span>Chocolate Brownie</span><span>₹90</span></li>
          <li><span>Cheesecake Slice</span><span>₹110</span></li>
          <li><span>Muffins</span><span>₹80</span></li>
        </ul>
      </div>
    </div>
  );
}

export default Menu;