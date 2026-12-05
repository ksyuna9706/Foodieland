import { Link } from "react-router-dom";
import "./Blog.css";
import chef from './Group 880.webp';


function Blog(){
    return(
        <div className="wrap">
            <div className="blogAbout">
                <div className="titleblock">
                 <h1>Everyone can be a chef in their own kitchen</h1>  
                 <p>Your own kitchen is the ultimate culinary playground where you set the rules, experiment with flavors without fear of judgment, and discover that the most valuable Michelin star is the happy silence at the dinner table when everyone enjoys the meal you have created.</p> 
                <Link to='/chef'>Learn More</Link>
                </div>
                <div className="image-blog">
                  <img src={chef} alt="" />  
                </div>
               
            </div>
        </div>
    )
}
export default Blog;