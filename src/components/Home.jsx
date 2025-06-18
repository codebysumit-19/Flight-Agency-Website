import React, { useEffect } from "react";
import takeoff from "../images/takeoff.png";
import nature from "../images/nature.mp4";
import Aos from "aos";
import "aos/dist/aos.css";

function Home() {
  useEffect(() => {
    //useEffect to set animation duration
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <div className="home flex container">
      <div className="mainText">
        <h1 data-aos="fade-up" data-aos-duration="2500">
          Create Ever-lasting Memories With Us
        </h1>
      </div>
      <div
        data-aos="fade-down"
        data-aos-duration="2500"
        className="homeImages flex"
      >
        <div className="videoDiv">
          <video src={nature} autoPlay muted loop playsInline className="video">
            {" "}
          </video>
        </div>
        <img src={takeoff} alt="" className="plane" />
      </div>
    </div>
  );
}

export default Home;
