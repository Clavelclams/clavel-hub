import { Skill } from '@/types';

interface SkillsCloudProps {
  skills: Skill[];
}

export default function SkillsCloud({ skills }: SkillsCloudProps) {
  // Grouper les compétences par catégorie
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="space-y-8">
      {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
        <div key={category}>
          <h3 className="text-xl font-bold text-gray-900 mb-4">{category}</h3>
          <div className="flex flex-wrap gap-3">
            {categorySkills.map((skill) => (
              <span
                key={skill.name}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-sm"
              >
                {skill.name}
                {skill.level && (
                  <span className="ml-2 text-blue-200">
                    {'★'.repeat(skill.level)}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
