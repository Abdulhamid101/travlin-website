import React from "react";
import styles from "./WhyChooseUsSection.module.css"
import images1 from "../../assets/WhyChoosesUs.png"

const WhyChooseUsSection = () => {
  return (
    <section className= {styles.third_section}>
      <div className= {styles.left}>
        <img src= {images1} alt="Why choose us" />
      </div>
      <div className= {styles.right}>
        <h2>Why choose us</h2>
        <p>
          Enjoy different experiences in every place you visit and discover new
          and affordable adventures of course
        </p>
        <div className= {styles.right_card}>
          <h4>Flight Ticket</h4>
          <p>Vitae donec pellentesque a aliquam et ultricies auctor</p>
        </div>
        <div className={styles.right_card}>
          <h4>Accommodation</h4>
          <p>Vitae donec pellentesque a aliquam et ultricies auctor</p>
        </div>
        <div className={styles.right_card}>
          <h4>Packaged Tour</h4>
          <p>Vitae donec pellentesque a aliquam et ultricies auctor</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
