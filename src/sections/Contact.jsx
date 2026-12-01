import React, { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'

function ContactIcon({ type }) {
  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M2 5.5a1.5 1.5 0 0 1 2.4-1.2L12 10l7.6-5.7A1.5 1.5 0 0 1 22 5.5V19h-4V10l-6 4.5L6 10v9H2z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M24 12a12 12 0 1 0-13.875 11.854v-8.385H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.469h-2.796v8.385A12 12 0 0 0 24 12Z" />
    </svg>
  )
}

export default function Contact() {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Email ' + profile.name, url: profile.email && 'mailto:' + profile.email, icon: 'email' },
    { label: 'GitHub', url: profile.github },
    { label: 'LinkedIn', url: profile.linkedin },
    ...profile.otherLinks,
  ].filter(link => link.url)

  return (
    <section id="contact" className="spread" aria-labelledby="contact-title">
      <SectionHeading id="contact-title">Contact</SectionHeading>
      <div>{links.length ? (
        <ul className="contact-links">
          {links.map(link => (
            <li key={link.url}>
              {link.icon === 'email' ? (
                <button className="email-trigger" aria-label="Write a message" type="button"
                  aria-expanded={open} aria-controls="contact-message" onClick={() => setOpen(!open)}>
                  <ContactIcon type="email" />
                </button>
              ) : <a href={link.url} aria-label={link.label}>
                {link.icon ? <ContactIcon type={link.icon} /> : link.label}
              </a>}
            </li>
          ))}
        </ul>
      ) : <p>Contact details to follow.</p>}
        {profile.email && <div hidden={!open} id="contact-message">
          <form className="message-form" action={'https://formsubmit.co/' + profile.email} method="post">
            <h3>Send me a message</h3>
            <label>Your email<input type="email" name="email" autoComplete="email" required /></label>
            <label>Message<textarea name="message" rows="5" required /></label>
            <input type="hidden" name="_subject" value="New message from my portfolio" />
            <small>FormSubmit forwards your email address and message to my inbox.</small>
            <button className="primary" type="submit">Send message</button>
          </form>
        </div>}
      </div>
    </section>
  )
}
