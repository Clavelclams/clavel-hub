import { Experience } from '@/types';
import Card from './Card';

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <Card className="h-full">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{experience.role}</h3>
          <p className="text-blue-600 font-semibold">{experience.company}</p>
        </div>
        <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
          {experience.period}
        </span>
      </div>

      <p className="text-gray-700 mb-4">{experience.description}</p>

      {experience.technologies && experience.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
}
