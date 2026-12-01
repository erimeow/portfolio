import React from 'react'

export default function ProjectCard({ project }) {
  const { title, description, screenshot, imageAlt, technologies = [], status, github, demo } = project
  const heading = (
    <>
      {screenshot
        ? <img className="project-cover" src={screenshot} alt={imageAlt || ''} loading="lazy" />
        : <div className="preview empty-preview">Screenshot to follow</div>}
      <h3>{title}</h3>
    </>
  )

  return (
    <article className="project">
      {demo ? <a className="project-link" href={demo} target="_blank" rel="noopener noreferrer">{heading}</a> : <div>{heading}</div>}
      {status && <p className="label">{status}</p>}
      {description && <p>{description}</p>}
      {technologies.length > 0 && <p>{technologies.join(' · ')}</p>}
      {github && <a href={github}>GitHub repository</a>}
    </article>
  )
}
