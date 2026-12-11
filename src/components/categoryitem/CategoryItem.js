import "./CategoryItem.css";
import { Link } from "react-router-dom";

function CategoryItem({
    strCategory,
    strCategoryThumb}){
    return(
        <div className="card" style={{borderRadius:'20px'}}>
           
            <img src={strCategoryThumb} alt={strCategory} />
            <h2>{strCategory}</h2>
            
          
            <div className="card-action">
                <Link to={`/category/${strCategory}`}>Watch Category</Link>
                </div>
        </div>
    )
}
export default CategoryItem;