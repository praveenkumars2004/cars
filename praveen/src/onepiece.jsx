import React from "react";
import "./onepiece.css";
import image1 from "./assets/1.png";
import image2 from "./assets/2.jpg";

function Onepiece() {
  return (
    <div className="onepiece-container">
      <h1 className="heading">ONE PIECE</h1>

      <img src={image1} alt="One Piece" className="first-image" />

      <div className="image">
        <img src={image2} alt="Luffy" className="second-image" />

        <div className="dialogue-box">
          <p>"I'm gonna be the Pirate King!"</p>
        </div>
      </div>
    </div>
  );
}

export default Onepiece;
