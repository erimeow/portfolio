import React from 'react'
import { profile } from '../data/profile'

export default function Footer() {
  return <footer className="wrap"><span>{profile.name}</span><a href="#home">Back to top</a></footer>
}
