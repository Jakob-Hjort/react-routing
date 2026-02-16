import "./Contact.css";

export default function Contact() {
  return (
    <section className="page">
      <h2 className="page_title">Contact</h2>
      <p className="page_lead">
        Her er en simpel kontaktformular (kun demo – sender ikke noget).
      </p>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          <span>Navn</span>
          <input placeholder="Skriv dit navn..." />
        </label>

        <label className="field">
          <span>Email</span>
          <input placeholder="Skriv din email..." />
        </label>

        <label className="field">
          <span>Besked</span>
          <textarea rows={4} placeholder="Skriv din besked..." />
        </label>

        <button className="primaryBtn" type="submit">
          Send besked
        </button>
      </form>
    </section>
  );
}