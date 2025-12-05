import React, { useEffect } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import './testcarosels.css';

import car3 from './assets/car3.jpg';
import cars6 from './assets/cars6.jpg';
import cars7 from './assets/cars7.jpg';

import m1 from './assets/m1.jpg';
import m2 from './assets/m2.jpg';
import m3 from './assets/m3.jpg';
import m4 from './assets/m10.jpg';
import m5 from './assets/m5.webp';
import m7 from './assets/m7.jpeg';
import m8 from './assets/m8.jpg';
import m9 from './assets/m9.jpg';

function CarouselFadeExample() {
  useEffect(() => {
    alert("Welcome to Toys Cars");

    const timer = setTimeout(() => {
      alert("Enjoy the Products");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Carousel fade>
        <Carousel.Item>
          <img className="d-block w-100" src={car3} alt="First slide" />
          <Carousel.Caption>
            <h3>Blaze Storm X</h3>
            <p>"Unleash lightning speed with the ultimate futuristic racer in your palm!"</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={cars6} alt="Second slide" />
          <Carousel.Caption>
            <h3>Neon Street Blazer</h3>
            <p>"Rule the streets with glowing speed and bold attitude."</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={cars7} alt="Third slide" />
          <Carousel.Caption>
            <h3>Black Thunder Mustang</h3>
            <p>"A bold, miniature beast built for thrilling toy races."</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <div className="marquee-container">
        <div className="marquee-track">
          {[m1, m2, m3, m4, m5,  m7, m8, m9, m1, m2, m3, m4, m5,  m7, m8, m9].map((img, i) => (
            <img src={img} alt={`m${i}`} key={i} />
          ))}
        </div>
      </div>
    </>
  );
}

export default CarouselFadeExample;
