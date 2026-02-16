import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout/MainLayout";
import Home from "./Pages/Home/Home";
import Products from "./Pages/Products/Products";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import SingleProduct from "./Pages/SingleProduct/SingleProduct.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        {/* Standardside */}
        <Route index element={<Home />} />

        <Route path="Products" element={<Products />} />
        <Route path="Products/:id" element={<SingleProduct />} />
        <Route path="About" element={<About />} />
        <Route path="Contact" element={<Contact />} />

      </Route>
    </Routes>
  );
}