import { Skill } from '@/types';

export const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'Frontend', level: 5 },
  { name: 'Next.js', category: 'Frontend', level: 5 },
  { name: 'TypeScript', category: 'Frontend', level: 4 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 5 },
  { name: 'Vue.js', category: 'Frontend', level: 3 },

  // Backend
  { name: 'Node.js', category: 'Backend', level: 4 },
  { name: 'Express', category: 'Backend', level: 4 },
  { name: 'Python', category: 'Backend', level: 4 },
  { name: 'FastAPI', category: 'Backend', level: 3 },

  // Database
  { name: 'MongoDB', category: 'Database', level: 4 },
  { name: 'PostgreSQL', category: 'Database', level: 4 },
  { name: 'Redis', category: 'Database', level: 3 },

  // DevOps
  { name: 'Docker', category: 'DevOps', level: 4 },
  { name: 'AWS', category: 'DevOps', level: 3 },
  { name: 'CI/CD', category: 'DevOps', level: 3 },
  { name: 'Git', category: 'DevOps', level: 5 },
];
