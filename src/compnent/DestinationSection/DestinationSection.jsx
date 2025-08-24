import React from "react";
import styles from "./DestinationSection.module.css"
import row1 from "../../assets/row1.png";
import row2 from "../../assets/row2.png";
import row3 from "../../assets/row3.png";
import row4 from "../../assets/row4.png";

const destinations = [
  { img: row1, title: "Lorem, ipsum dolor.", desc: "Lorem ipsum dolor sit.", days: "3 Days" },
  { img: row2, title: "Lorem, ipsum dolor.", desc: "Lorem ipsum dolor sit.", days: "3 Days" },
  { img: row3, title: "Lorem, ipsum dolor.", desc: "Lorem ipsum dolor sit.", days: "3 Days" },
  { img: row4, title: "Lorem, ipsum dolor.", desc: "Lorem ipsum dolor sit.", days: "3 Days" }
];

const DestinationsSection = () => {
  return (
    <section className= {styles.second_section}>
      <h4>Population Destination</h4>
      <p>Vacation to make your experience enjoyable in Indonesia</p>
      <div className={styles.row_container}>
        {destinations.map((item, index) => (
          <div className= {styles.row_items} key={index}>
            <div className= {styles.image_item}>
              <img src={item.img} alt="" />
            </div>
            <div className= {styles.row_text}>
              <small>{item.title}</small>
              <p>{item.desc}</p>
              <span>{item.days}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DestinationsSection;
