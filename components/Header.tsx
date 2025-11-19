import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
          Hub
        </Link>

        <ul className="flex gap-6 items-center">
          <li>
            <a href="#roles" className="text-gray-700 hover:text-blue-600 transition-colors">
              Rôles
            </a>
          </li>
          <li>
            <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors">
              Projets
            </a>
          </li>
          <li>
            <a href="#experience" className="text-gray-700 hover:text-blue-600 transition-colors">
              Expérience
            </a>
          </li>
          <li>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
