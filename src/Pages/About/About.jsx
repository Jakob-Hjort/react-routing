import "./About.css";

export default function About() {
  return (
    <section className="page">
      <h2 className="page_title">About</h2>
      <p className="page_lead">
        Denne side forklarer kort hvordan routing er sat op i projektet.
      </p>

      <div className="aboutBox">
        <h3>Sådan virker det i denne app</h3>
        <ol>
          <li><b>MainLayout</b> viser Header, Navigation og Footer på alle sider</li>
          <li><b>Outlet</b> viser den aktuelle side (Home/About/Contact)</li>
          <li><b>NavLink</b> giver aktiv styling på det link du står på</li>
        </ol>
      </div>
    </section>
  );
}