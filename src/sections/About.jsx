import React from 'react'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="spread" aria-labelledby="about-title">
      <SectionHeading id="about-title">About me</SectionHeading>
      <div>{profile.about.map(text => <p key={text}>{text}</p>)}</div>
    </section>
  )
}
