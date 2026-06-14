import './App.css';

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo">CloudSync</div>
        <nav className="nav">
          <a href="#" className="nav-link">Inicio</a>
          <a href="#" className="nav-link">Precios</a>
          <a href="#" className="nav-link">Soporte</a>
        </nav>
      </header>

      <section className="hero">
        <h1 className="hero-title">Sincronización Inteligente</h1>
        <p className="hero-subtitle">
          La plataforma más rápida y segura para gestionar tus activos digitales en la nube. Automatiza tu flujo de trabajo hoy mismo.
        </p>
        <a href="#" className="button">Pruébalo Gratis</a>
      </section>

      <section className="features">
        <h2 className="section-title">¿Por qué elegir CloudSync?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Velocidad</h3>
            <p>Transferencias ultra rápidas optimizadas para grandes volúmenes de datos.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Seguridad</h3>
            <p>Cifrado de extremo a extremo y cumplimiento con estándares globales.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛠️</div>
            <h3>Integración</h3>
            <p>Conéctalo fácilmente con tus herramientas favoritas mediante nuestra API.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} CloudSync Inc. Todos los derechos reservados.</p>
        <p>Esta es una landing page de demostración.</p>
      </footer>
    </div>
  );
}

export default App;