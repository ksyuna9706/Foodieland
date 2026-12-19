import './CatalogCategory.css';
import bf from './image 25.webp';
import vegan from './image 20.webp';
import beef from './image 21.webp';
import desert from './image 22.webp';
import Miscellaneous from './image 23.webp';
import shrimp from './shrimp-emoji-clipart-md.png';
import { Link } from 'react-router-dom';

function CatalogCategory() {
    return (
        <div className="wrap" >
            <div className="catalogInfo">
                <h1>Categories</h1>
                <p><Link to='/recipes'>View All Categories</Link></p>
            </div>

            <div className="catalog">
                <div className="Breakfast catalog-block">
                    <Link to='category/Breakfast'>
                        <img src={bf} alt="" />
                        <h3>Breakfast</h3></Link>
                </div>

                <div className="Vegan catalog-block">
                    <Link to='category/Vegan'>
                        <img src={vegan} alt="" />
                        <h3>Vegan</h3></Link>
                </div>
                <div className="Beef catalog-block">
                    <Link to='category/Beef'>
                        <img src={beef} alt="" />
                        <h3>Beef</h3></Link>
                </div>

                <div className="Dessert catalog-block">
                    <Link to='category/Dessert'>
                        <img src={desert} alt="" />
                        <h3>Dessert</h3></Link>
                </div>

                <div className="Miscellaneous catalog-block">
                    <Link to='category/Miscellaneous'>
                        <img src={Miscellaneous} alt="" />
                        <h3>Miscellaneous</h3></Link>
                </div>

                <div className="Shrimp catalog-block">
                    <Link to='/category/Seafood'>
                        <img src={shrimp} alt="" />
                        <h3>Seafood</h3></Link>
                </div>
            </div>

        </div>
    )
}
export default CatalogCategory;