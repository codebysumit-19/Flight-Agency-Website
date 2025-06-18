import React, { useEffect } from "react";
import japan from "../images/japan.jpg";
import traveler1 from "../images/traveler1.jpg";
import Statue_of_Unity from "../images/Statue_of_Unity.jpg";
import newyork from "../images/newyork.jpg";
import angkor from "../images/angkor.jpg";
import amit from "../images/amit.jpg";
import sumit from "../images/sumit.jpg";
import sneha from "../images/sneha.jpg";
import Aos from "aos";
import "aos/dist/aos.css";

const travelers = [
  //using high order array meyhod called Map to display all the data
  {
    id: 1,
    destinationImage: Statue_of_Unity,
    travelerImage: sumit,
    travelerName: "Sumit Kumar",
  },

  {
    id: 2,
    destinationImage: japan,
    travelerImage: amit,
    travelerName: "Amit Kumar",
  },

  {
    id: 3,
    destinationImage: newyork,
    travelerImage: sneha,
    travelerName: "Sneha",
  },

  {
    id: 4,
    destinationImage: angkor,
    travelerImage: traveler1,
    travelerName: "Sonali",
  },
];

function Travelers() {
  useEffect(() => {
    //useEffect to set animation duration
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <div className="travelers container section">
      <div className="sectionContainer">
        <h2 data-aos="fade-down" data-aos-duration="2500">
          Top travelers of this month!
        </h2>
        <div className="travelersContainer grid">
          {travelers.map(
            ({ id, destinationImage, travelerImage, travelerName }) => {
              return (
                <div
                  data-aos="fade-up"
                  data-aos-duration="2500"
                  key={id}
                  className="singleTraveler"
                >
                  <img src={destinationImage} className="destinationImage" />
                  <div className="travelerDetails">
                    <div className="travelerPicture">
                      <img src={travelerImage} className="travelerImage" />
                    </div>
                    <div className="travelerName">
                      <span>{travelerName}</span>
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}

export default Travelers;
