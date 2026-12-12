import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/main/Home";
import Contacts from "./pages/main/Contacts";
import NotFound from "./pages/main/NotFound";
import Category from "./pages/main/Category";
import Recipe from "./components/Recipe";
import RecipePage from "./pages/recipePage/RecipePage";
import BlogArticle from "./pages/blogArticle/BlogArticle";
import BecomeChef from "./pages/blogArticle/becomeChef/BecomeChef";
import Conditions from "./pages/main/Conditions";

function App() {
  
  return (

    <>

      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="contacts" element={<Contacts />} />
          <Route path="blog" element={<BlogArticle />} />
          <Route path="recipes" element={<RecipePage />} />
      
   
          <Route path="chef" element={<BecomeChef />} />
          <Route path="conditions" element={<Conditions />} />
           <Route path="category/:name" element={<Category />} />
          <Route path="meal/:id" element={<Recipe />} />
      

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

    </>
  );
}

export default App;
