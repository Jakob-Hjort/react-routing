import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="page">
      <h2 className="page_title">Home</h2>
      <p className="page_lead">
        Velkommen! Dette er standardsiden (index route). Her kan du teste routing
        uden reload.
      </p>

      <div className="cards">
        <article className="card">
          <h3>Hvad er en SPA?</h3>
          <p>
            React loader én gang og skifter komponenter baseret på URL’en i stedet
            for at hente en ny HTML-side.
          </p>
        </article>

        <article className="card">
          <h3>Bonus</h3>
          <p>Knappen herunder bruger <b>useNavigate</b> til at gå til Contact.</p>
          <button className="primaryBtn" onClick={() => navigate("/contact")}>
            Gå til Contact
          </button>
        </article>
      </div>
    </section>
  );
}