import { useState, useEffect } from "react";
import { getAllCategories } from "../../api";
import Main from "../main/Main";
import Example from "../example/Example";
import Blog from "../blog/Blog";
import CheckOut from "../check/CheckOut";
import Try from "../try/Try";
import Form from "../../components/form/Form";
import CatalogCategory from "../catalogCategoryPage/CatalogCategory";

function Home() {
    const [catalog, setCatalog] = useState([]);

    useEffect(() => {
        getAllCategories().then(data => {
            setCatalog(data.categories);
        })
    }, []);




    return (

        <div className="wrap">
            <Main />
            
            <CatalogCategory/>
            <Example />
            <Blog/>
            <CheckOut/>
            <Try />
            <Form />
        </div>
    )
}

export default Home;