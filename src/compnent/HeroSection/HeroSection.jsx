import React from "react";
import styles from "./HeroSection.module.css"
import images1 from "../../assets/hero.png"

const HeroSection = () => {
  return (
    <section className= {styles.first_section}>
      <div className= {styles.left}>
        <h1>Start your journey by one, explore beautiful world!</h1>
        <p>
          Plan and book your perfect trip with expert advice and travel tips,
          destination information and inspiration from us!
        </p>
      </div>
      <div className= {styles.right}>
        <img src= {images1} alt="hero" />
      </div>
    </section>
  );
};

export default HeroSection;
