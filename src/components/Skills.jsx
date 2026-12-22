const SKILL_GROUPS = [
  {
    category: 'Core Frontend',
    description: 'Foundations used in every interface and layout.',
    items: ['HTML5', 'CSS3', 'Responsive Design', 'JavaScript (ES6+)', 'JSX'],
  },
  {
    category: 'React & State Management',
    description: 'Component architecture and client-side state patterns.',
    items: [
      'React.js',
      'Props & Reusable Components',
      'useState & useEffect',
      'useReducer',
      'Context API',
      'Controlled Forms',
    ],
  },
  {
    category: 'Routing, APIs & Data',
    description: 'Multi-page navigation, async workflows, and persistence.',
    items: [
      'React Router',
      'Fetch API & Async/Await',
      'Axios',
      'JSON Server (Mock REST)',
      'LocalStorage',
      'Search Debouncing',
    ],
  },
  {
    category: 'UI Libraries & Tooling',
    description: 'Visualization, component kits, and project workflow.',
    items: ['Recharts', 'Material UI', 'Vite', 'Git', 'GitHub'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">03 &mdash; Capabilities</span>
          <h2>Technical Skills</h2>
          <p className="section-lead">
            Tools and concepts applied across my React coursework and web
            development projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.category} className="skill-card">
              <h3>{group.category}</h3>
              <p className="skill-desc">{group.description}</p>
              <ul className="skill-tags">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
