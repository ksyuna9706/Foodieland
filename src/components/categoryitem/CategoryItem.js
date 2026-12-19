import { useState } from "react";
import "./CategoryItem.css";
import { Link } from "react-router-dom";

function CategoryItem({
    strCategory,
    strCategoryThumb, strCategoryDescription }) {
const [window, setWindow] = useState(false);

    return (
        <div className="card one" style={{ border: 'none' }} >
            <div className="informDescr" 
            onClick={()=>setWindow(true)}
            onMouseLeave={()=>setWindow(false)}>!</div>
             {window && (
        <div className="info-modal">
          <p>{strCategoryDescription}</p>
        </div>
      )}

            <img src={strCategoryThumb} alt={strCategory} className="card-img-top" />
            <h2 className="card-title">{strCategory}</h2>
          
            <div className="card-action">
                             
                <Link to={`/category/${strCategory}`}>Watch Category</Link>
            </div>
        </div>
    )
}
export default CategoryItem;