import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Projet 1',
    description: 'Description détaillée de votre premier projet. Objectifs, défis relevés et résultats obtenus.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    date: '2024',
    category: 'Web Development',
    roleId: 'mabb',
    link: 'https://example.com/project-1',
    github: 'https://github.com/username/project-1',
  },
  {
    id: 'project-2',
    title: 'Projet 2',
    description: 'Description détaillée de votre deuxième projet. Technologies utilisées et impact.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Docker'],
    date: '2024',
    category: 'Backend',
    roleId: 'vea',
    github: 'https://github.com/username/project-2',
  },
  {
    id: 'project-3',
    title: 'Projet 3',
    description: 'Description détaillée de votre troisième projet. Innovation et solutions apportées.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'AWS'],
    date: '2023',
    category: 'Full-Stack',
    roleId: 'vena',
    link: 'https://example.com/project-3',
  },
];
