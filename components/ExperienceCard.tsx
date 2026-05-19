import { WorkExperience } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ExperienceCard({ experience }: { experience: WorkExperience }) {
  const jobTitle = getMetafieldValue(experience.metadata?.job_title) || experience.title
  const company = getMetafieldValue(experience.metadata?.company)
  const location = getMetafieldValue(experience.metadata?.location)
  const description = getMetafieldValue(experience.metadata?.description)
  const technologies = getMetafieldValue(experience.metadata?.technologies)
  const startDate = experience.metadata?.start_date
  const endDate = experience.metadata?.end_date
  const isCurrent = experience.metadata?.current
  const logo = experience.metadata?.company_logo

  const formatDate = (date: string | undefined) => {
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  }

  return (
    <div className="relative pl-8 pb-12 border-l-2 border-surface-light last:pb-0">
      <div className="absolute -left-2 top-0 w-4 h-4 rounded-full gradient-bg" />
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-start gap-4 mb-4">
          {logo && (
            <img
              src={`${logo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
              alt={company}
              width={60}
              height={60}
              className="w-15 h-15 rounded-lg bg-white p-2"
            />
          )}
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">{jobTitle}</h3>
            <p className="text-accent font-medium">{company}</p>
            <div className="flex flex-wrap gap-3 text-sm text-gray-400 mt-1">
              <span>
                {formatDate(startDate)} - {isCurrent ? 'Present' : formatDate(endDate)}
              </span>
              {location && <span>• {location}</span>}
            </div>
          </div>
        </div>
        {description && (
          <p className="text-gray-300 mb-4 whitespace-pre-line">{description}</p>
        )}
        {technologies && (
          <div className="flex flex-wrap gap-2">
            {technologies.split(',').map((tech, i) => (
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
  )
}