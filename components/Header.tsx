import React from 'react';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-gray-300 hover:text-white transition-colors duration-300">
    {children}
  </a>
);

interface HeaderProps {
  onTryClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onTryClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800/50 bg-gray-900/50 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-bold text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">App</span>Promo
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#demo">Demo</NavLink>
            <NavLink href="#showcase">Showcase</NavLink>
            <NavLink href="#use-cases">Use Cases</NavLink>
          </nav>
          <button
            onClick={onTryClick}
            className="hidden md:block font-semibold px-5 py-2 rounded-lg transition-all duration-300 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/20"
          >
            Try the Wizard
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;