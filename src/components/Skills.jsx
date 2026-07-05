import { motion } from 'framer-motion';

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative py-24 px-6 lg:px-12" id="skills">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] dark:bg-purple-900/10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] dark:bg-pink-900/10"></div>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Skills</span></h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A showcase of the technologies and tools I use to build robust and scalable applications.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-white/60 dark:bg-surface-dark/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <i className="fa-solid fa-code text-purple-600 dark:text-purple-400"></i>
              </div>
              Frontend
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300 border border-orange-200 dark:border-orange-800/50 hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-colors cursor-default">
                <i className="fa-brands fa-html5 text-lg"></i> HTML
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors cursor-default">
                <i className="fa-brands fa-css3-alt text-lg"></i> CSS
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800/50 hover:bg-yellow-100 dark:hover:bg-yellow-900/40 transition-colors cursor-default">
                <i className="fa-brands fa-js text-lg"></i> JavaScript
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-cyan-50 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/50 hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-colors cursor-default">
                <i className="fa-brands fa-react text-lg"></i> React
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-code text-lg"></i> TypeScript
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-300 border border-sky-200 dark:border-sky-800/50 hover:bg-sky-100 dark:hover:bg-sky-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-wind text-lg"></i> Tailwind
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-default">
                <span className="font-bold">N</span> Next.js
              </span>
            </div>
          </motion.div>
          <motion.div
            className="bg-white/60 dark:bg-surface-dark/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                <i className="fa-solid fa-server text-pink-600 dark:text-pink-400"></i>
              </div>
              Backend
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300 border border-green-200 dark:border-green-800/50 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors cursor-default">
                <i className="fa-brands fa-node text-lg"></i> Node.js
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gray-50 text-gray-700 dark:bg-gray-800/50 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-default">
                <i className="fa-solid fa-server text-lg"></i> Express.js
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800/50 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-database text-lg"></i> MongoDB
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-slate-50 text-slate-700 dark:bg-slate-800/50 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-default">
                <i className="fa-solid fa-database text-lg"></i> PostgreSQL
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-cyan-50 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/50 hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-cloud text-lg"></i> NeonDB
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-300 border border-violet-200 dark:border-violet-800/50 hover:bg-violet-100 dark:hover:bg-violet-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-layer-group text-lg"></i> Prisma
              </span>
            </div>
          </motion.div>
          <motion.div
            className="bg-white/60 dark:bg-surface-dark/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <i className="fa-solid fa-toolbox text-orange-600 dark:text-orange-400"></i>
              </div>
              Tools
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300 border border-red-200 dark:border-red-800/50 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors cursor-default">
                <i className="fa-brands fa-git-alt text-lg"></i> Git
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-default">
                <i className="fa-brands fa-github text-lg"></i> GitHub
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-code text-lg"></i> VS Code
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800/50 hover:bg-yellow-100 dark:hover:bg-yellow-900/40 transition-colors cursor-default">
                <i className="fa-solid fa-fire text-lg"></i> Firebase
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}