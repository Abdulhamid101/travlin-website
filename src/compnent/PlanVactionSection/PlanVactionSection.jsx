import React from "react";
import styles from "./PlanVactionSection.module.css"
import images1 from "../../assets/PlanVaction.png"

const PlanVacationSection = () => {
  return (
    <section className= {styles.fourth_section}>
      <div className= {styles.fourth_section_top}>
        <h2>Plan Your Vacation!</h2>
        <p>
          For many people, organising a trip is a headache. Register to jointly
          determine vacation destinations and dates.
        </p>
      </div>
      <div className={styles.fourth_image}>
        <img src={images1} alt="Plan vacation" />
      </div>
    </section>
  );
};

export default PlanVacationSection;
