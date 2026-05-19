import Link from 'next/link'
import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'
import SkillCard from '@/components/SkillCard'
import { getFeaturedProjects, getSkills, getWorkExperience } from '@/lib/cosmic'

export default async function HomePage() {
  const [featuredProjects, skills, experiences] = await Promise.all([
    getFeaturedProjects(),
    getSkills(),
    getWorkExperience(),
  ])

  const topSkills = skills.slice(0, 8)
  const recentExperiences = experiences.slice(0, 3)

  return (
    <>
      <Hero />

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Projects</h2>
                <p className="text-gray-400">Selected work from recent years</p>
              </div>
              <Link href="/projects" className="text-accent hover:text-accent-hover">
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {topSkills.length > 0 && (
        <section className="py-16 px-6 bg-surface/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Core Skills</h2>
                <p className="text-gray-400">Technologies I work with daily</p>
              </div>
              <Link href="/skills" className="text-accent hover:text-accent-hover">
                View all →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {topSkills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Experience */}
      {recentExperiences.length > 0 && (
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Recent Experience</h2>
                <p className="text-gray-400">My professional journey</p>
              </div>
              <Link href="/experience" className="text-accent hover:text-accent-hover">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {recentExperiences.map((exp) => (
                <div key={exp.id} className="glass-card rounded-xl p-6">
                  <div className="flex items-start justify-between flex-wrap gap-3">
                    <div>
                      <h3 className="text-xl font-bold">{exp.metadata?.job_title}</h3>
                      <p className="text-accent">{exp.metadata?.company}</p>
                    </div>
                    <span className="text-sm text-gray-400">{exp.metadata?.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-card rounded-3xl p-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Let's work together</h2>
          <p className="text-xl text-gray-300 mb-8">
            Have a project in mind? Let's build something amazing.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:shresthrarujal1928@gmail.com"
              className="px-6 py-3 rounded-lg gradient-bg font-medium hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href="https://linkedin.com/in/rujal-shrestha"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/5"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  )
}