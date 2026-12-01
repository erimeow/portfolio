import React from 'react'
import SectionHeading from '../components/SectionHeading'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="spread" aria-labelledby="skills-title">
      <SectionHeading id="skills-title">Professional Skills</SectionHeading>
      <ul>
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
    </section>
  )
}
