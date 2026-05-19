import ProjectCard from '@/components/ProjectCard'
import { getProjects } from '@/lib/cosmic'

export const metadata = {
  title: 'Projects - Rujal Shrestha',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A collection of work spanning microservices, cloud architecture, and platform engineering.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No projects available yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}