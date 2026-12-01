import React, { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'
import { profile } from '../data/profile'

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Professional Skills'],
  ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact'],
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    function updateActive() {
      const marker = document.querySelector('header').getBoundingClientRect().bottom + 32
      let current = 'home'
      for (const [id] of links) {
        if (document.getElementById(id).getBoundingClientRect().top <= marker) current = id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact'
      setActive(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  return (
    <header><div className="masthead wrap">
      <a className="signature" href="#home">{profile.name}</a>
      <nav aria-label="Sections">
        {links.map(([id, label]) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>
        ))}
      </nav>
      <ThemeToggle />
    </div></header>
  )
}
