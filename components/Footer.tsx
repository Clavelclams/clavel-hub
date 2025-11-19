export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8 mt-20">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400">
          &copy; {currentYear} - Tous droits réservés
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Construit avec Next.js, TypeScript & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
