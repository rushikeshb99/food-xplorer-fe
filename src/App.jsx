import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Layout from "./layout/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import MealPlanner from "./pages/MealPlanner";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/mealplanner" element={<MealPlanner />} />
            {/* <Route path="/search-results" element={<ProductSearchByQuery /> */}
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
