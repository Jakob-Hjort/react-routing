import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout/MainLayout";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        {/* Standardside */}
        <Route index element={<Home />} />

        <Route path="About" element={<About />} />
        <Route path="Contact" element={<Contact />} />

      </Route>
    </Routes>
  );
}