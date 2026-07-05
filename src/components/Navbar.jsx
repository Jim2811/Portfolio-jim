import { useState } from 'react';
import useTheme from '../hooks/useTheme';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full px-6 py-4 lg:px-12 backdrop-blur-md bg-white/80 dark:bg-[#0a0514]/80 border-b border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-[#0a0514]/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-400 shrink-0" href="/">
          Rukhsat<span className="text-purple-600 dark:text-purple-400">&lt;/&gt;</span>
        </a>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center space-x-8">
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/">Home</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#about">About</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#skills">Skills</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#education">Education</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#certificates">Certificates</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#projects">Projects</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#contact">Contact</a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-600 dark:hover:border-purple-400 transition-all shadow-sm focus:outline-none"
              onClick={toggleTheme}
              id="theme-toggle"
            >
              <i className={`fa-solid ${theme === 'dark' ? 'fa-sun text-yellow-400' : 'fa-moon'}`}></i>
            </button>
            <button className="md:hidden text-gray-600 dark:text-gray-300 focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <i className="fa-solid fa-bars text-2xl"></i>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col space-y-4 pt-4">
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#education" onClick={() => setIsMenuOpen(false)}>Education</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#certificates" onClick={() => setIsMenuOpen(false)}>Certificates</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors" href="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}