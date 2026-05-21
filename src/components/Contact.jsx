import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-left">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you! Whether you have a question, feedback, or just want to say hello — we're all ears ☕
        </p>

        <div className="contact-details">
          <p><strong>📍 Address:</strong> 123 Brew Lane, City Center, India</p>
          <p><strong>📞 Phone:</strong> +91 8281622153</p>
          <p><strong>📧 Email:</strong> caffesera@gmail.com</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      <div className="contact-map">
        <iframe
          title="Caffe Sera Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62773.123456!2d76.241234!3d10.527839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85f1234567890%3A0xabcdef1234567890!2sCafe!5e0!3m2!1sen!2sin!4v123456789"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;