function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">Debanjan Das</p>
          <p className="footer-meta">
            BCA (H) &middot; Section 4C &middot; Techno India University
          </p>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="mailto:ddebanjan460@gmail.com">Email</a>
          <a
            href="https://github.com/debanjan-ti"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {currentYear} Debanjan Das. Built with React &amp; external CSS.</p>
      </div>
    </footer>
  );
}

export default Footer;
