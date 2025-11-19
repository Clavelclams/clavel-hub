import { Role } from '@/types';
import Card from './Card';

interface RoleCardProps {
  role: Role;
}

export default function RoleCard({ role }: RoleCardProps) {
  return (
    <Card className="h-full">
      <div
        className="w-full h-2 rounded-t-lg mb-4 -mt-6 -mx-6"
        style={{ backgroundColor: role.color || '#3B82F6' }}
      />

      <h3 className="text-2xl font-bold text-gray-900 mb-2">{role.name}</h3>

      {role.position && (
        <p className="text-blue-600 font-semibold mb-2">{role.position}</p>
      )}

      {role.period && (
        <p className="text-gray-500 text-sm mb-4">{role.period}</p>
      )}

      <p className="text-gray-700 mb-4">{role.description}</p>

      {role.link && (
        <a
          href={role.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          En savoir plus →
        </a>
      )}
    </Card>
  );
}
