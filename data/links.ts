import { ContactLink } from '@/types';

export const contactLinks: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:votre.email@example.com',
    type: 'email',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/votre-profil',
    type: 'linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/votre-username',
    type: 'github',
  },
  {
    id: 'twitter',
    label: 'Twitter',
    url: 'https://twitter.com/votre-username',
    type: 'twitter',
  },
  {
    id: 'website',
    label: 'Site Web',
    url: 'https://votre-site.com',
    type: 'website',
  },
];
