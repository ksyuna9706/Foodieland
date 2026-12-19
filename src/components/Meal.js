import { Link } from "react-router-dom";
import "../components/Meal.css";
function Meal({ strMeal, strMealThumb, idMeal,strCountry}) {
    return (
        <div className="card">
            <img src={strMealThumb} alt={strMeal} />
            <h2>{strMeal}</h2>
           <div className="mealCountry" ><h2># {strCountry}</h2></div> 
       

            <div className="card-action">
                <Link to={`/meal/${idMeal}`}>Watch Recipe</Link>
                </div>
        </div>
    )
}
export default Meal;