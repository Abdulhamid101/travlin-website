import React, { useState } from "react";
import styles from "./NavBar.module.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav>
        <div className={styles.header_logo}>
          <h2>Travling!</h2>
        </div>
        <div className={styles.nav_content}>
          <ul>
            <li>
              <Link to="/destination">Destination</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
          </ul>
          <div className={styles.nav_btn}>
            <button>
              <Link to="/signin">Sign in</Link>
            </button>
            <div className={styles.nav_btn2}>
              <button>
                <Link to="/signup">Sign up</Link>
              </button>
            </div>
          </div>
        </div>
        <button className={styles.sidebar_toggle} onClick={toggleSidebar}>
          ☰
        </button>
      </nav>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <button className={styles.closeBtn} onClick={toggleSidebar}>
          ×
        </button>
        <Link to="/">Home</Link>
        <Link to="/destination">Destinations</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <div className={styles.nav_btn}>
          <button>
            <Link to="/signin">Sign in</Link>
          </button>
          <div className={styles.nav_btn2}>
            <button>
              <Link to="/signup">Sign up</Link>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
export default Navbar;
