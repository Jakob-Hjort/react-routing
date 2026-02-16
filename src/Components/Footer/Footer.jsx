import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>© {new Date().getFullYear()} Jakob Hjort</span>
        <span className="dot">•</span>
        <span>React Router Opgave</span>
      </div>
    </footer>
  );
}