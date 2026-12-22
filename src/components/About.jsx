const HIGHLIGHTS = [
  {
    title: 'Component-Driven UI',
    description:
      'Structuring React interfaces into clear, reusable JSX modules styled with maintainable external stylesheets.',
  },
  {
    title: 'State & Data Flow',
    description:
      'Working with props, React hooks, Context API, reducers, and client-side persistence using localStorage.',
  },
  {
    title: 'API & Routing Ready',
    description:
      'Building multi-page SPAs with React Router and integrating REST APIs using Fetch, Axios, and JSON Server.',
  },
];

function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">01 &mdash; Introduction</span>
          <h2>About Me</h2>
        </div>

        <div className="about-layout">
          <div className="about-text">
            <p>
              I am <strong>Debanjan Das</strong>, a Bachelor of Computer
              Applications (Honours) student in Section 4C at{' '}
              <strong>Techno India University</strong> (2023&ndash;2027). I enjoy
              turning straightforward ideas into structured, dependable web
              interfaces that are easy to read and use across desktop and mobile
              screens.
            </p>
            <p>
              My coursework and hands-on projects center around React
              development&mdash;starting from foundational JSX and props up to
              API-backed dashboards, routing, client-side authentication, CRUD
              workflows, and data visualization.
            </p>
          </div>

          <div className="highlights-list">
            {HIGHLIGHTS.map((item) => (
              <article key={item.title} className="highlight-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
