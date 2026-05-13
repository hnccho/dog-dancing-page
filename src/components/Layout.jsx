import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">
          <span className="title-dog">🐶</span>
          멍멍이의 댄스 파티
          <span className="title-dog">🐶</span>
        </h1>
        <p className="subtitle">강아지를 클릭하면 멈춰요! 왈왈! 🦴</p>
      </header>

      <main className="main">{children}</main>

      <footer className="footer">
        <p>Made with ❤️ &amp; 🐾</p>
      </footer>
    </div>
  );
}
