import React from 'react'
import { profile } from '../data/profile'

export default function Hero() {
  const initials = profile.name.trim().split(/\s+/).map(word => word[0]).join('')
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div>
        <p className="label">{profile.role}</p>
        <p className="greeting">{profile.greeting}</p>
        <h1 id="name">{profile.name}</h1>
        <p className="introduction">{profile.introduction}</p>
        <div className="actions">
          <a className="primary" href="#projects">View projects</a>
          <a href="#contact">Contact me</a>
        </div>
      </div>
      <figure className="portrait">
        {profile.photo
          ? <img src={profile.photo} alt={profile.name} />
          : <><span className="monogram" aria-hidden="true">{initials}</span><figcaption>Portrait placeholder</figcaption></>}
      </figure>
    </section>
  )
}
