import Link from 'next/link'
import { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProjectCard({ project }: { project: Project }) {
  const name = getMetafieldValue(project.metadata?.project_name) || project.title
  const description = getMetafieldValue(project.metadata?.short_description)
  const techStack = getMetafieldValue(project.metadata?.tech_stack)
  const screenshot = project.metadata?.screenshot

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="glass-card rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-300 hover:transform hover:-translate-y-1">
        {screenshot && (
          <div className="aspect-video overflow-hidden bg-surface">
            <img
              src={`${screenshot.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
              alt={name}
              width={600}
              height={338}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold text-white group-hover:gradient-text transition-all">
              {name}
            </h3>
            {project.metadata?.featured && (
              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>
          {description && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
          )}
          {techStack && (
            <div className="flex flex-wrap gap-2">
              {techStack.split(',').slice(0, 4).map((tech, i) => (
                <span
                  key={i}
                  className="text-xs bg-surface-light text-gray-300 px-2 py-1 rounded"
                >
                  {tech.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}