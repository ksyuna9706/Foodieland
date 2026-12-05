import "./Main.css";
import timer from './Timer.webp';
import kn from './ForkKnife.webp';
import chicken from "./baked-chicken-wings-asian-style-tomatoes-sauce-plate 1.webp";
import chef from './featured.webp';
import CA from '../blogArticle/CA.webp';
import john from './Ellipse 2.webp';
import Chicken from './i.webp';
import past from './i (1).webp'

import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

function Main(){
    return(
<div className="main wrap">
<Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={Chicken}
          alt="chicken"
        />
        <Carousel.Caption>
          <h5>Spicy delicious chicken wings</h5>
          <p>These spicy delicious chicken wings are a masterpiece of texture and flavor, boasting a perfectly crisp, golden-brown exterior that gives way to incredibly tender, juicy meat.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={chef}
          alt="chef"
        />
        <Carousel.Caption>
          <h5>Full Guide to Becoming a Professional Chef</h5>
          <p>Becoming a professional chef is a path that combines craft, management, and continuous learning. Here is a detailed guide that will help you chart this course.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={past}
          alt="CA"
        />
        <Carousel.Caption>
          <h5>The ideal Spaghetti Carbonara</h5>
          <p>Guanciale provides a specific type of pork fat that is softer and more aromatic than bacon, which is essential for the mouthfeel of the sauce.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

    

</div>
    )
}

export default Main;

