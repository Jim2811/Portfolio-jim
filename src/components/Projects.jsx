import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Link } from "react-router-dom";
import { projects } from "../lib/projects";

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="relative py-24 px-6 lg:px-12" id="projects">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px] dark:bg-purple-900/10"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-pink-600/5 rounded-full blur-[100px] dark:bg-pink-900/10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              Projects
            </span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my
            expertise in the MERN stack and modern web development.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="flex gap-6 overflow-x-auto px-4 pb-4 md:px-6 snap-x snap-mandatory overflow-y-hidden scroll-smooth custom-scrollbar"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="snap-start flex-shrink-0 w-[320px] md:w-[360px] xl:w-[380px]"
              >
                <Card className="flex h-full min-h-[560px] w-full flex-col bg-white dark:bg-[#160d29] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group">
                  <div className="w-full aspect-[16/10] overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <CardHeader className="p-6 flex flex-col flex-1">
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {project.name}
                    </CardTitle>
                    <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                        {project.brief}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.stack?.map((tech, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center gap-2 px-2 py-1 text-xs font-medium rounded-md bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300 border border-purple-100 dark:border-purple-800/30"
                          >
                            {tech.icon && (
                              <i className={`${tech.icon} text-xs`} aria-hidden="true"></i>
                            )}
                            {tech.text}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full rounded-lg border border-purple-200 bg-purple-50 px-3 py-2.5 text-center text-sm font-semibold text-purple-700 transition hover:-translate-y-0.5 hover:bg-purple-100 dark:border-purple-800/50 dark:bg-purple-900/20 dark:text-purple-300"
                        >
                          <i className="fa-solid fa-arrow-up-right-from-square mr-2"></i>
                          Live Preview
                        </a>
                      ) : (
                        <span className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-center text-sm font-semibold text-gray-500 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-400">
                          Live Preview Unavailable
                        </span>
                      )}

                      <Link
                        to={`/project/${project.id}`}
                        className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-0.5 hover:shadow-purple-500/40"
                      >
                        <i className="fa-solid fa-circle-info mr-2"></i>
                        View Details
                      </Link>

                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-center text-sm font-semibold text-gray-700 transition hover:-translate-y-0.5 hover:border-pink-400 hover:text-pink-600 dark:border-gray-700 dark:bg-[#110a1f] dark:text-gray-200"
                        >
                          <i className="fa-brands fa-github mr-2"></i>
                          Git Repo
                        </a>
                      ) : (
                        <span className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-center text-sm font-semibold text-gray-500 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-400">
                          Git Repo Unavailable
                        </span>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
