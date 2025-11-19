import { ContactLink } from '@/types';

interface ContactLinksProps {
  links: ContactLink[];
}

export default function ContactLinks({ links }: ContactLinksProps) {
  const getIcon = (type: ContactLink['type']) => {
    switch (type) {
      case 'email':
        return '✉️';
      case 'linkedin':
        return '💼';
      case 'github':
        return '👨‍💻';
      case 'twitter':
        return '🐦';
      case 'website':
        return '🌐';
      default:
        return '🔗';
    }
  };

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all duration-300"
        >
          <span className="text-xl">{getIcon(link.type)}</span>
          <span className="font-medium text-gray-900">{link.label}</span>
        </a>
      ))}
    </div>
  );
}
