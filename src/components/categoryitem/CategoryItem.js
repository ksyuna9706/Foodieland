import "./CategoryItem.css";
import { Link } from "react-router-dom";

function CategoryItem({
    strCategory,
    strCategoryThumb}){
    return(
        <div className="card" style={{borderRadius:'20px',width:'18rem'}}>
           
            <img src={strCategoryThumb} alt={strCategory} className="card-img-top" />
            
            
          
            <div className="card-action card-body">
                <h2 className="card-title">{strCategory}</h2>
                <Link to={`/category/${strCategory}`}>Watch Category</Link>
                </div>
        </div>
    )
}
export default CategoryItem;