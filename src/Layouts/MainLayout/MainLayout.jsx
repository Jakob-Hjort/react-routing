import { Outlet } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Navigation from "../../Components/Navigation/Navigation";
import Footer from "../../Components/Footer/Footer";
import "./MainLayout.css";

export default function MainLayout() {
  return (
    <div className="layout">
      <div className="layout_container">
        <Header />
        <Navigation />

        <main className="layout_main">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}