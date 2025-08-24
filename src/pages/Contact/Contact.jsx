import React from "react";
import styles from "./Contact.module.css"

const Contact = () => {
  return (
    <div className={styles.contact_page}>
      <section className= {styles.contact_hero}>
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Reach out today!</p>
      </section>

      {/* Contact Info + Form */}
      <section className= {styles.contact_container}>
        <div className= {styles.contact_info}>
          <h2>Get in Touch</h2>
          <p><strong>Email:</strong> support@travling.com</p>
          <p><strong>Phone:</strong> +234 812 345 6789</p>
          <p><strong>Address:</strong> 12 Ocean Drive, Lagos, Nigeria</p>

          <div className= {styles.social_links}>
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className= {styles.contact_form}>
          <h2>Send Us a Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      <section className= {styles.map_section}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.665920... (replace with your location)"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="map"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
