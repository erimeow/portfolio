import React from 'react'
import SectionHeading from '../components/SectionHeading'
import { education, experience, certifications } from '../data/experience'

function HistoryList({ heading, entries }) {
  return (
    <div className="history">
      <h3>{heading}</h3>
      <ul>{entries.map(entry => (
        <li key={entry.title}>
          <strong>{entry.title}</strong>
          <span>{entry.detail}</span>
          <small>{entry.date}</small>
        </li>
      ))}</ul>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="spread" aria-labelledby="experience-title">
      <SectionHeading id="experience-title">Experience &amp; certifications</SectionHeading>
      <div>
        <HistoryList heading="Education" entries={education} />
        <HistoryList heading="Work experience" entries={experience} />
      </div>
      <div className="certificate-gallery">
        <div>
          <h3>Certificates of attendance</h3>
          <p>Project Tuklas Teknolohiya</p>
        </div>
        <ul className="certificate-grid">
          {certifications.map(cert => (
            <li key={cert.file}>
              <a href={'/certificates/' + cert.file} aria-label={'View full-size certificate: ' + cert.title}>
                <img src={'/certificates/' + cert.file} alt={'Certificate of attendance for ' + cert.title} loading="lazy" />
              </a>
              <strong>{cert.title}</strong>
              <small>{cert.date}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
