import './Example.css';
import timer from '../main/Timer.webp';
import kn from "../main/ForkKnife.webp";
import hamburger from './burger.webp';
import fish from './fish.webp';
import pan from "./pancake.webp";
import veg from './vegetables.webp';
import meatballs from './meatballs.webp';
import orange from './orangePancake.webp';
import chicken from './chiken.webp';
import pasta from './pasta.webp';
import health from './health.webp';
import { Link } from 'react-router-dom';


function Example() {
    return (
        <div className="example">
            <div className="wrap">
                <h1>Simple and tasty recipes</h1>
                <p>The philosophy of simple and tasty recipes lies in the art of letting high-quality ingredients speak for themselves, transforming a routine weeknight dinner into a genuine moment of joy without demanding hours in the kitchen.</p>
                <div className="recipeExapmle">
                    <div className="blockExample">
                        <img src={hamburger} alt="" />
                        <Link to='meal/53099'>
                            <h3>Big and Juicy Wagyu Beef Cheesburger</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /><Link to='category/Beef'>Beef</Link></div>
                        </div>

                    </div>
                    <div className="blockExample">
                        <img src={fish} alt="" />
                        <Link to='meal/52959'>
                        <h3>Fresh Lime Roasted Salmon with Ginger Sauce</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /><Link to='category/Seafood'>Seafood</Link> </div>
                        </div>

                    </div>
                    <div className="blockExample">
                        <img src={pan} alt="" />
                        <Link to='meal/53331'>
                        <h3>Strawberry Oatmeal Pancake with Honey Syrup</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /> <Link to='category/Breakfast'>Breakfast</Link></div>
                        </div>

                    </div>
                    <div className="blockExample">
                        <img src={veg} alt="" />
                        <Link to='meal/53484'>
                        <h3>Simple heart of palm & tomato salad</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /> <Link to='category/Starter'>Starter</Link></div>
                        </div>

                    </div>
                    <div className="blockExample">
                        <img src={meatballs} alt="" />
                        <Link to='meal/53206'>
                        <h3>Thai chicken cakes with sweet chilli sauce</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /> <Link to='category/Chicken'>Chicken</Link></div>
                        </div>

                    </div>
                    <div className="blockExamlple">
                    <div className="health">
                        <img src={health} alt="" />

                    </div>    
                    </div>
                    
                    <div className="blockExample">
                        <img src={orange} alt="" />
                        <Link to='meal/53316'>
                        <h3>Beetroot pancakes</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /> <Link to='category/Dessert'>Dessert</Link></div>
                        </div>

                    </div>
                    <div className="blockExample">
                        <img src={chicken} alt="" />
                        <Link to='meal/53161'>
                        <h3>Chicken & Chorizo Rice Pot</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /> <Link to='category/Chicken'>Chicken</Link></div>
                        </div>

                    </div>
                    <div className="blockExample">
                        <img src={pasta} alt="" />
                        <Link to='meal/52837'>
                        <h3>Pilchard Puttanesca</h3></Link>
                        <div className="blockExample-1">
                            <div className="time"><img src={timer} alt="" />30 minutes</div>
                            <div className="ch"><img src={kn} alt="" /> <Link to='category/Pasta'>Pasta</Link></div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    )
}
export default Example;
