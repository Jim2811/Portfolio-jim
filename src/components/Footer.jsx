export default function Footer() {
  return (
    <footer className="bg-surface-light dark:bg-[#0d071a] border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600/5 rounded-full blur-[80px]"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-600/5 rounded-full blur-[80px]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-2">
            <a className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-400 inline-block mb-4" href="#">
              Rukhsat<span className="text-purple-600 dark:text-purple-400">&lt;/&gt;</span>
            </a>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              A passionate MERN Stack Developer dedicated to building scalable, user-friendly, and modern web applications. Let's build something amazing together.
            </p>
            <div className="flex space-x-4">
              <a className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-600 dark:hover:border-purple-400 transition-all duration-300" href="https://github.com/Jim2811">
                <i className="fa-brands fa-github text-sm"></i>
              </a>
              <a className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300" href="https://www.linkedin.com/in/rukhsat-hossain-jim/">
                <i className="fa-brands fa-linkedin-in text-sm"></i>
              </a>
              <a className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 hover:border-blue-600 dark:hover:border-blue-500 transition-all duration-300" href="https://www.facebook.com/rukhsat.ruksathossain/">
                <i className="fa-brands fa-facebook-f text-sm"></i>
              </a>
            </div>
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-1 flex flex-col items-start lg:items-end">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 lg:text-right">
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#home">Home</a></li>
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#about">About</a></li>
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#skills">Skills</a></li>
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#education">Education</a></li>
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#certificates">Certificates</a></li>
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#projects">Projects</a></li>
              <li><a className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-500 text-sm text-center md:text-left">
            © 2024 Rukhsat. All rights reserved.
          </p>
          <div className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-1">
            Made with <i className="fa-solid fa-heart text-red-500 text-xs animate-pulse"></i> by Rukhsat
          </div>
        </div>
      </div>
    </footer>
  );
}