import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header_inner">
        <div>
          <h1 className="header_title">React Routing Opgave</h1>
          <p className="header_subtitle">
            En SPA med react-router-dom og MainLayout
          </p>
        </div>
      </div>
    </header>
  );
}