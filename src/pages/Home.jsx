import React from "react";
import HeroSection from "../compnent/HeroSection/HeroSection.jsx";
import DestinationsSection from "../compnent/DestinationSection/DestinationSection.jsx";
import WhyChooseUsSection from "../compnent/WhyChooseUsSection/WhyChooseUsSection.jsx";
import PlanVacationSection from "../compnent/PlanVactionSection/PlanVactionSection.jsx";

const Home = () => {
  return (
    <>
      <HeroSection />
      <DestinationsSection />
      <WhyChooseUsSection />
      <PlanVacationSection />
    </>
  );
};

export default Home;
