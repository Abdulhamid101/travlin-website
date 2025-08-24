import React from "react";
import styles from "./Footer.module.css"

const Footer = () => {
  return (
    <footer className= {styles.flight_footer}>
      <div className= {styles.footer_top}>
        <div className= {styles.footer_brand}>
          <h2>Travling!</h2>
          <p>
            Your gateway to the skies. Book flights, track trips, and explore
            the world with ease.
          </p>
        </div>
        <div className= {styles.footer_links}>
          <h4>Explore</h4>
          <ul>
            <li><a href="#">Destinations</a></li>
            <li><a href="#">Book a Flight</a></li>
            <li><a href="#">Flight Status</a></li>
            <li><a href="#">Travel Guides</a></li>
          </ul>
        </div>
        <div className= {styles.footer_signin}>
          <h4>Welcome</h4>
          <form>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Sign In</button>
            <button type="submit" id="sign_up">Sign Up</button>
          </form>
        </div>
      </div>
      <div className= {styles.footer_bottom}>
        <p>&copy; 2025 SkyTravel. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
