import React from "react";
import styles from "./About.module.css"

const AboutUs = () => {
  return (
    <div className={styles.about_container}>
      <section className={styles.about_hero}>
        <h1>About <span>WanderMore</span></h1>
        <p>We don’t just plan trips — we craft unforgettable journeys.</p>
      </section>
      <section className= {styles.about_story}>
        <div className={styles.story_text}>
          <h2>Our Story</h2>
          <p>
            WanderMore was born out of a love for discovery. 
            From hidden gems in Africa to breathtaking landscapes in Europe, 
            we’ve dedicated ourselves to connecting people with cultures, 
            cuisines, and experiences that go beyond the ordinary.  
          </p>
        </div>
        <div className={styles.story_image}>
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Travel story" />
        </div>
      </section>

      {/* Our Mission */}
      <section className={styles.about_mission}>
        <h2>Our Mission</h2>
        <p>
          To inspire and enable travelers to see the world differently, 
          while promoting sustainable and responsible tourism.  
        </p>
      </section>
      <section className={styles.about_values}>
        <h2>Why Travel With Us?</h2>
        <div className={styles.values_grid}>
          <div className= {styles.value_card}>
            <h3>🌍 Local Expertise</h3>
            <p>We partner with locals to give you authentic travel experiences.</p>
          </div>
          <div className={styles.value_card}>
            <h3>✨ Unique Journeys</h3>
            <p>We craft tailor-made itineraries, not cookie-cutter packages.</p>
          </div>
          <div className={styles.value_card}>
            <h3>♻️ Eco-Friendly</h3>
            <p>Sustainability is at the core of every adventure we design.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className= {styles.about_team}>
        <h2>Meet Our Team</h2>
        <div className={styles.team_grid}>
          <div className={styles.team_member}>
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Team member" />
            <h3>Sarah Johnson</h3>
            <p>Founder & Chief Explorer</p>
          </div>
          <div className={styles.team_member}>
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team member" />
            <h3>David Kim</h3>
            <p>Travel Curator</p>
          </div>
          <div className={styles.team_member}>
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Team member" />
            <h3>Amina Yusuf</h3>
            <p>Culture & Experience Designer</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
