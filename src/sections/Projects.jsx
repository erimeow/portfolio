import React from 'react'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="spread" aria-labelledby="projects-title">
      <SectionHeading id="projects-title">Projects</SectionHeading>
      <div>{projects.length ? projects.map(project => <ProjectCard key={project.id} project={project} />) : <p className="empty">Project details will appear here as I add my work.</p>}</div>
    </section>
  )
}
