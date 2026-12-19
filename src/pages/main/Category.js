
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { getFilteredCategory} from "../../api";
import MealList from "../../components/MealList";
import Preloader from "../../components/preloader/Preloader";
import "./Category.css";


function Category() {
    
    const { name } = useParams();
    const [meals, setMeals] = useState([]);
    const [page, setPage] = useState(1);
    const perPage = 8;
    const navigate = useNavigate();


    let goBack = () => navigate(-1);
    useEffect(() => {
        getFilteredCategory(name).then(data => setMeals(data.meals))
    }, [name]);

    const totalPages = Math.max(1, Math.ceil(meals.length / perPage));
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    for (let i = start; i <= end; i++) pages.push(i);

    const pageMeals = useMemo(() => {
        const start = (page - 1) * perPage;
        return meals.slice(start, start + perPage);
    }, [meals, page, perPage]);
   

    useEffect(() => setPage(1), [name]);
    
    return (
        <div className="wrap">

            <button className="btnCategory" onClick={goBack} style={{ marginBottom: '20px', marginLeft: '20px' }}>Go Back</button>

            <div style={{ display: "flex", gap: 6, alignItems: "center" }} className="paginationCategory">
                <button disabled={page === 1} onClick={() => setPage(page - 1)} style={{ color: page === 1 ? 'silver' : 'black' }}>Prev</button>

                {start > 1 && <button onClick={() => setPage(1)}>1</button>}
                {start > 2 && <span>…</span>}

                {pages.map((p) => (
                    <button key={p} onClick={() => setPage(p)}
                        style={{ fontWeight: p === page ? "bold" : "normal", background: p === page ? "black" : "white", color: p === page ? "white" : "black", textDecoration: p === page ? "underline" : "none" }}>{p}</button>
                ))}

                {end < totalPages - 1 && <span>…</span>}
                {end < totalPages && <button onClick={() => setPage(totalPages)}>{totalPages}</button>}

                <button disabled={page === totalPages} onClick={() => setPage(page + 1)} style={{ color: page === end ? 'silver' : 'black' }}>Next</button>
            </div>


            {
                !meals.length ? (<Preloader />) : (
                    <div className="mealCategory">
                        <h1 className="card-title">{name}</h1>
                     
                        <MealList meals={pageMeals} />
                    </div>)
            }
              
           
        </div>
    )
}
export default Category;