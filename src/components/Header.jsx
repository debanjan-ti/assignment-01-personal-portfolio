function Header() {
  return (
    <header id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">Student Portfolio &middot; Batch 2023&ndash;2027</p>
          <h1 className="hero-title">Debanjan Das</h1>
          <p className="hero-subtitle">
            BCA (Honours) undergraduate at Techno India University focused on
            building clean, responsive web applications with React and modern
            JavaScript.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Get in Touch
            </a>
            <a
              href="https://github.com/debanjan-ti"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              GitHub Profile
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Academic summary">
          <div className="hero-avatar" aria-hidden="true">
            DD
          </div>
          <dl className="profile-meta">
            <div className="meta-row">
              <dt>Student ID</dt>
              <dd>231001102372</dd>
            </div>
            <div className="meta-row">
              <dt>Program</dt>
              <dd>BCA (H)</dd>
            </div>
            <div className="meta-row">
              <dt>Section</dt>
              <dd>4C</dd>
            </div>
            <div className="meta-row">
              <dt>Session</dt>
              <dd>2023&ndash;2027</dd>
            </div>
            <div className="meta-row">
              <dt>University</dt>
              <dd>Techno India University</dd>
            </div>
          </dl>
        </aside>
      </div>
    </header>
  );
}

export default Header;
