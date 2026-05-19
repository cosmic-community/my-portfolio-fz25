import { Skill } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SkillCard({ skill }: { skill: Skill }) {
  const name = getMetafieldValue(skill.metadata?.skill_name) || skill.title
  const proficiency = skill.metadata?.proficiency_percentage || 0
  const years = skill.metadata?.years_experience
  const level = getMetafieldValue(skill.metadata?.proficiency_level)
  const icon = skill.metadata?.icon

  return (
    <div className="glass-card rounded-xl p-5 hover:border-accent/50 transition-all">
      <div className="flex items-center gap-3 mb-3">
        {icon && (
          <img
            src={`${icon.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
            alt={name}
            width={40}
            height={40}
            className="w-10 h-10 rounded"
          />
        )}
        <div className="flex-1">
          <h4 className="font-semibold text-white">{name}</h4>
          {level && <p className="text-xs text-gray-400">{level}</p>}
        </div>
        {years && (
          <span className="text-sm text-accent font-medium">{years}y</span>
        )}
      </div>
      {proficiency > 0 && (
        <div className="w-full bg-surface-light rounded-full h-2 overflow-hidden">
          <div
            className="gradient-bg h-full rounded-full transition-all duration-500"
            style={{ width: `${proficiency}%` }}
          />
        </div>
      )}
    </div>
  )
}