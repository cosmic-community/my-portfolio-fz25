import ExperienceCard from '@/components/ExperienceCard'
import { getWorkExperience } from '@/lib/cosmic'

export const metadata = {
  title: 'Experience - Rujal Shrestha',
}

export default async function ExperiencePage() {
  const experiences = await getWorkExperience()

  return (
    <div className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            8+ years building enterprise-grade systems across healthcare, finance, and platform engineering.
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No experience entries available yet.
          </div>
        ) : (
          <div>
            {experiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}