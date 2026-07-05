import { motion } from 'framer-motion';
import Jim from '../assets/jim.png';
import Resume from '../assets/rukhsat-hossain-jim-resume.pdf';
export default function Home() {
  return (
    <section className="flex items-center justify-center px-6 lg:px-12 py-12 min-h-[calc(100vh-80px)]" id="home">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          className="space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl lg:text-6xl font-display font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi, I'm <span className="text-gray-900 dark:text-white">Rukhsat</span>
          </motion.h2>
          <motion.h3
            className="text-3xl lg:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 dark:from-purple-400 dark:via-pink-400 dark:to-orange-300 pb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            MERN Stack Developer
          </motion.h3>
          <motion.p
            className="text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Crafting modern, responsive, and user-friendly web applications. Specializing in the MERN stack to bring creative ideas to life with clean code and pixel-perfect design.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 transform hover:-translate-y-0.5" href={Resume} download>
              <span className="flex items-center gap-2">
                Download Resume
                <i className="fa-solid fa-download group-hover:animate-bounce"></i>
              </span>
              <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <div className="flex items-center gap-4">
              <a className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-600 dark:hover:border-purple-400 transition-all duration-300" href="https://github.com/Jim2811">
                <i className="fa-brands fa-github text-xl"></i>
              </a>
              <a className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300" href="https://www.linkedin.com/in/rukhsat-hossain-jim/">
                <i className="fa-brands fa-linkedin-in text-xl"></i>
              </a>
              <a className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:border-red-500 dark:hover:border-red-400 transition-all duration-300" href="mailto:rukhsathossain2811@gmail.com">
                <i className="fa-regular fa-envelope text-xl"></i>
              </a>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          className="relative flex justify-center lg:justify-end mt-12 lg:mt-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] bg-gradient-to-tr from-purple-600/20 to-pink-600/20 rounded-full blur-2xl dark:from-purple-600/30 dark:to-pink-600/30"></div>
          <div className="relative w-[300px] h-[300px] lg:w-[400px] lg:h-[400px]">
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 p-1 shadow-2xl shadow-purple-900/50">
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-800 relative">
                <img alt="Rukhsat developer portrait" className="w-full h-full object-cover opacity-90 hover:scale-110 transition-transform duration-700" src={Jim}/>
              </div>
            </div>
            <motion.div
              className="absolute -bottom-2 right-4 lg:bottom-4 lg:-right-4 animate-float z-20"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center shadow-lg shadow-blue-500/20 backdrop-blur-sm bg-opacity-80">
                <i className="fa-brands fa-react text-3xl text-[#61DAFB]"></i>
              </div>
            </motion.div>
            <motion.div
              className="absolute top-0 left-0 lg:-left-4 animate-float-delayed z-20"
              whileHover={{ scale: 1.1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center shadow-lg shadow-green-500/20 backdrop-blur-sm bg-opacity-80">
                <i className="fa-brands fa-node-js text-2xl text-[#68A063]"></i>
              </div>
            </motion.div>
            <motion.div
              className="absolute top-4 right-0 lg:-top-2 lg:right-8 animate-float-slow z-20"
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center shadow-lg shadow-green-800/20 backdrop-blur-sm bg-opacity-80">
                <i className="fa-solid fa-leaf text-lg text-[#47A248]"></i>
              </div>
            </motion.div>
            <motion.div
              className="absolute bottom-1/4 -left-2 lg:-left-8 animate-float z-20"
              whileHover={{ scale: 1.1, rotate: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center shadow-lg shadow-yellow-500/20 backdrop-blur-sm bg-opacity-80">
                <i className="fa-brands fa-js text-xl text-[#F7DF1E]"></i>
              </div>
            </motion.div>
            <div className="absolute inset-0 rounded-full border border-purple-500/10 scale-110 pointer-events-none"></div>
            <div className="absolute inset-0 rounded-full border border-pink-500/10 scale-125 pointer-events-none"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}