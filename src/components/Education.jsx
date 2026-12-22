const EDUCATION_RECORDS = [
  {
    period: '2023 – 2027',
    degree: 'Bachelor of Computer Applications (Honours)',
    institution: 'Techno India University',
    details: [
      'Student ID: 231001102372',
      'Section: 4C',
      'Focus: Web Development, React.js, Frontend Architecture & Data Handling',
    ],
    status: 'Pursuing',
  },
];

const COURSEWORK = [
  'React Environment Setup & JSX',
  'Reusable Components & Props',
  'State Management (useState, useReducer, Context API)',
  'REST API Integration (Fetch, Axios & JSON Server)',
  'Client-Side Routing & Authentication',
  'Charts, Tables & Responsive CSS Design',
];

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">02 &mdash; Academic Background</span>
          <h2>Education</h2>
        </div>

        <div className="education-grid">
          <div className="timeline">
            {EDUCATION_RECORDS.map((entry) => (
              <article key={entry.degree} className="edu-card">
                <div className="edu-card-top">
                  <span className="edu-period">{entry.period}</span>
                  <span className="edu-badge">{entry.status}</span>
                </div>
                <h3>{entry.degree}</h3>
                <p className="edu-institution">{entry.institution}</p>
                <ul className="edu-details">
                  {entry.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="coursework-card">
            <h3>Key Project Coursework</h3>
            <p className="coursework-intro">
              Practical React modules covered across the lab assignment series:
            </p>
            <ul className="coursework-list">
              {COURSEWORK.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Education;
