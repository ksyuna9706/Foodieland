import { useState, useEffect,useMemo } from "react"
import { getAllCategories } from "../../api"
import Preloader from "../../components/preloader/Preloader"
import CategoryList from "../../components/categoryList/CategoryList";
import Try from "../try/Try";

function RecipePage() {
    const [catalog, setCatalog] = useState([]);
         const [page, setPage] = useState(1);
    const perPage = 8;
    const totalPages = Math.max(1, Math.ceil(catalog.length / perPage));
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    for (let i = start; i <= end; i++) pages.push(i);

    const pageCatalog = useMemo(() => {
        const start = (page - 1) * perPage;
        return catalog.slice(start, start + perPage);
    }, [catalog, page, perPage]);

    

    useEffect(() => setPage(1), [catalog.length]);


    useEffect(() => {
        getAllCategories().then(data => {
            setCatalog(data.categories);
        })
    }, []);

    return (
        <div className="wrap">
            <div style={{ display: "flex", gap: 6, alignItems: "center" }} className="paginationCategory">
                <button disabled={page === 1} onClick={() => setPage(page - 1)} style={{ color: page === 1 ? 'silver' : 'black' }}>Prev</button>

                {start > 1 && <button onClick={() => setPage(1)}>1</button>}
                {start > 2 && <span>…</span>}

                {pages.map((p) => (
                    <button key={p} onClick={() => setPage(p)}
                        style={{ fontWeight: p === page ? "bold" : "normal", background: p === page ? "black" : "white", color: p === page ? "white" : "black" }}>{p}</button>
                ))}

                {end < totalPages - 1 && <span>…</span>}
                {end < totalPages && <button onClick={() => setPage(totalPages)}>{totalPages}</button>}

                <button disabled={page === totalPages} onClick={() => setPage(page + 1)} style={{ color: page === end ? 'silver' : 'black' }}>Next</button>
            </div>
            {
                !catalog.length ? (<Preloader />) :(
                <>
                <CategoryList catalog={pageCatalog}/>
                <Try/>
                </>)  }

        </div>
    )}
    export default RecipePage;






