import "./Footer.css"
import { Link } from 'react-router-dom';
import fb from '../header/001-facebook.webp';
import tw from '../header/003-twitter.webp';
import inst from "../header/004-instagram.webp";

function Footer() {
    return (
        <div className="footer">
        <div className="wrap">
            <hr />
            <div className="footer-block">
            <div className="logo"><Link to="/">Foodieland</Link></div>
            <div className="right">
                <ul>

                    <li><Link to="/recipes">Recipes</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                    <li><Link to="/contacts">Contacts</Link></li>
                </ul>
                <div className="social">
                    <Link to="http://facebook.fr"><img src={fb} alt="" /></Link>
                    <Link to="https://x.com"><img src={tw} alt="" /></Link>
                    <Link to="http://instagram.com/"><img src={inst} alt="" /></Link>
                </div>
</div>
            </div>
            <div className="footerCopy">Copyright - {new Date().getFullYear()}</div>
        </div>
</div>



    )


}

export default Footer;