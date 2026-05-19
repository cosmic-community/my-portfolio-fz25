// app/projects/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProjectBySlug } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const name = getMetafieldValue(project.metadata?.project_name) || project.title
  const shortDesc = getMetafieldValue(project.metadata?.short_description)
  const fullDesc = getMetafieldValue(project.metadata?.full_description)
  const techStack = getMetafieldValue(project.metadata?.tech_stack)
  const liveUrl = getMetafieldValue(project.metadata?.live_url)
  const githubUrl = getMetafieldValue(project.metadata?.github_url)
  const screenshot = project.metadata?.screenshot
  const gallery = project.metadata?.gallery

  return (
    <div className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/projects" className="text-accent hover:text-accent-hover mb-6 inline-block">
          ← Back to Projects
        </Link>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">{name}</h1>
        {shortDesc && (
          <p className="text-xl text-gray-300 mb-6">{shortDesc}</p>
        )}

        <div className="flex flex-wrap gap-3 mb-8">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg gradient-bg font-medium hover:opacity-90"
            >
              Live Demo →
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg border border-white/20 hover:bg-white/5"
            >
              View Code
            </a>
          )}
        </div>

        {screenshot && (
          <div className="rounded-2xl overflow-hidden mb-8 glass-card">
            <img
              src={`${screenshot.imgix_url}?w=2000&h=1125&fit=crop&auto=format,compress`}
              alt={name}
              width={1000}
              height={563}
              className="w-full h-auto"
            />
          </div>
        )}

        {fullDesc && (
          <div className="prose prose-invert max-w-none mb-8">
            <div
              className="text-gray-300 leading-relaxed whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: fullDesc }}
            />
          </div>
        )}

        {techStack && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {techStack.split(',').map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-surface-light text-gray-200"
                >
                  {tech.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {gallery && gallery.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Gallery</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {gallery.map((img, i) => (
                <img
                  key={i}
                  src={`${img.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                  alt={`${name} screenshot ${i + 1}`}
                  width={600}
                  height={400}
                  className="rounded-xl w-full h-auto"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}