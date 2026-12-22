import { useState } from 'react';

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: 'ddebanjan460@gmail.com',
    href: 'mailto:ddebanjan460@gmail.com',
    external: false,
  },
  {
    label: 'Phone',
    value: '+91 7029771293',
    href: 'tel:+917029771293',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/debanjan-ti',
    href: 'https://github.com/debanjan-ti',
    external: true,
  },
  {
    label: 'Institution',
    value: 'Techno India University (Sec 4C)',
    href: null,
    external: false,
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [mailtoHref, setMailtoHref] = useState('');
  const [formError, setFormError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (mailtoHref) setMailtoHref('');
    if (formError) setFormError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\r\nEmail: ${cleanEmail}\r\n\r\n${cleanMessage.replace(
        /\r?\n/g,
        '\r\n'
      )}`
    );
    setFormError('');
    setMailtoHref(`mailto:ddebanjan460@gmail.com?subject=${subject}&body=${body}`);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">04 &mdash; Get in Touch</span>
          <h2>Contact Information</h2>
          <p className="section-lead">
            Feel free to reach out for academic collaborations, project
            discussions, or web development inquiries.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-details">
            {CONTACT_ITEMS.map((item) => (
              <div key={item.label} className="contact-item">
                <span className="contact-label">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="contact-value contact-link"
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="contact-value">{item.value}</span>
                )}
              </div>
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Compose a Message</h3>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Prepare Email
            </button>

            <div role="status" aria-live="polite">
              {formError && (
                <p className="form-note form-error">{formError}</p>
              )}
              {mailtoHref && (
                <p className="form-note">
                  Draft ready &mdash;{' '}
                  <a href={mailtoHref} className="contact-link">
                    open in your email app
                  </a>{' '}
                  to send it to Debanjan.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
