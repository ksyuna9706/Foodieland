import "./Main.css";
import timer from './Timer.webp';
import kn from './ForkKnife.webp';
import chicken from "./baked-chicken-wings-asian-style-tomatoes-sauce-plate 1.webp";
import chef from './featured.webp';
import CA from '../blogArticle/CA.webp';
import john from './Ellipse 2.webp';
import Chicken from './i.webp';
import past from './i (1).webp';
import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import { Link } from "react-router-dom";

function Main() {
  return (
    <div className="main wrap">
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={Chicken}
            alt="chicken"
          />
          <Carousel.Caption className="main-info">
            <Link to='/meal/53557'>Spicy delicious chicken wings</Link>
            <p>Crisp golden skin shatters to reveal juicy, tender meat — heat, smoke and a sticky-sweet glaze in every bite.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src={chef}
            alt="chef"
          />
          <Carousel.Caption className="main-info">
            <Link to='chef'>Full Guide to Becoming a Professional Chef</Link>

            <p>Becoming a professional chef is a path that combines craft, management, and continuous learning. Here is a detailed guide that will help you chart this course.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src={past}
            alt="CA"
          />
          <Carousel.Caption className="main-info">
            <Link to='meal/52982'>The Ideal Spaghetti Carbonara</Link>
            <p>Guanciale provides a specific type of pork fat that is softer and more aromatic than bacon, which is essential for the mouthfeel of the sauce.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>



    </div>
  )
}

export default Main;

