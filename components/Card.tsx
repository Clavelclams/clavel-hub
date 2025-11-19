interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-lg p-6 border border-gray-200 shadow-sm
        ${hover ? 'hover:shadow-lg hover:border-gray-300 transition-all duration-300' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
