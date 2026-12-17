import { useParams } from 'react-router'
import projects from '../data/projects.json'

export default function CaseStudy() {
  const { slug } = useParams() // the last part of the URL
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <h1 className="container-page py-20 text-3xl">Project not found</h1>
  }

  return <h1 className="container-page py-20 text-3xl">{project.title}</h1>
}