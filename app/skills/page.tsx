import SkillCard from '@/components/SkillCard'
import { getSkills, getMetafieldValue } from '@/lib/cosmic'
import { Skill } from '@/types'

export const metadata = {
  title: 'Skills - Rujal Shrestha',
}

export default async function SkillsPage() {
  const skills = await getSkills()

  const grouped: Record<string, Skill[]> = {}
  skills.forEach((skill) => {
    const category = getMetafieldValue(skill.metadata?.category) || 'Other'
    if (!grouped[category]) {
      grouped[category] = []
    }
    grouped[category].push(skill)
  })

  const categories = Object.keys(grouped)

  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Skills</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I've mastered over 8+ years of engineering.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No skills available yet.
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((category) => {
              const categorySkills = grouped[category]
              if (!categorySkills || categorySkills.length === 0) return null

              return (
                <div key={category}>
                  <h2 className="text-2xl font-bold mb-6 text-accent">{category}</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {categorySkills.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}