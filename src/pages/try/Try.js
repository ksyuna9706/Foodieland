import './Try.css';
import salad from './image 26.webp';
import meat from './image 26 (1).webp';
import rice from './image 26 (2).webp';
import taco from './image 26 (3).webp';
import ChSalad from './image 26 (4).webp';
import sandwich from './image 26 (5).webp';
import vegan from './image 26 (6).webp';
import ramen from './image 26 (7).webp';
import timer from '../main/Timer.webp';
import kn from '../main/ForkKnife.webp';
import { Link } from 'react-router-dom';

function Try() {
    return (
        <div className="wrap">
            <div className="try">
                <div className="tryTitle">
                 <h1>Try this delicious recipe <br /> to make your day</h1>
                <p>If your day needs a spark of pure comfort, try this delicious recipe to make your day truly special.</p>   
                </div>
                
                <div className="tryBlocks">
                    <div className="tryBlock">
                        <img src={salad} alt="salad" style={{width:'290px'}} />
                        <Link to='/meal/53559'><h1>Baked brie with sorrel jam  </h1></Link>
                        
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /> <Link to='category/Starter'>Starter</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={meat} alt="meat" style={{width:'290px'}} />
                        <Link to='/meal/53135'>
                        <h1>Milanesa    </h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /> <Link to='category/Beef'>Beef</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={rice} alt="rice" style={{width:'290px'}} />
                        <Link to='/meal/53309'>
                        <h1>Cucumber & fennel salad </h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /> <Link to='category/Vegetarian'>Vegetarian</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={taco} alt="taco" style={{width:'290px'}} />
                        <Link to='/meal/53217'>
                        <h1>Shawarma chuck roast wrap   </h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /> <Link to='category/Beef'>Beef</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={ChSalad} alt="ChSalad" style={{width:'290px'}}/>
                        <Link to='/meal/52945'>
                        <h1>Kung Pao Chicken g</h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /> <Link to='category/Chicken'>Chicken</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={sandwich} alt="sandwich" style={{width:'290px'}} />
                        <Link to='/meal/53076'>
                        <h1>Bread omelette  </h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /> <Link to='category/Breakfast'>Breakfast</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={vegan} alt="vegan" style={{width:'290px'}}/>
                        <Link to='/meal/53573'>
                        <h1>Papaya salad </h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /><Link to='category/Vegetarian'>Vegetarian</Link></div></div>
                    </div>
                    <div className="tryBlock">
                        <img src={ramen} alt="ramen" style={{width:'290px'}} />
                        <Link to='/meal/53466'>
                        <h1>Belgian Waterzooi Chicken </h1></Link>
                        <div className="tryTime">
                        <div className="time1"><img src={timer} alt="" />30 minutes</div>
                        <div className="ch1"><img src={kn} alt="" /><Link to='category/Chicken'>Chicken</Link></div></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Try;