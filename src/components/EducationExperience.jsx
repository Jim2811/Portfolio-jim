import { motion } from 'framer-motion';

const educationStops = [
  
  {
    title: 'Diploma in Computer Science and Technology',
    institution: 'Rangpur Polytechnic Institute, Rangpur, Bangladesh',
    period: '2023 — Present',
    detail: 'Focusing on computer science fundamentals, data structures, and algorithms. Applying academic knowledge directly to build full-stack MERN applications, responsive UIs, and RESTful APIs.'
  },
  {
    title: 'Secondary School Certificate (SSC) in Science',
    institution: 'Lions School & College, Rangpur, Bangladesh',
    period: 'Completed',
    detail: 'Built a strong foundation in mathematics and science, developing the analytical thinking and problem-solving capabilities required for advanced programming and software engineering.'
  }
];

const credentials = [
  {
    title: 'Certificate of Excellence in Complete Web Development',
    institution: 'Programming Hero',
    detail: 'Learned the MERN stack, modern web development practices, and built multiple full-stack projects with a focus on clean code and responsive design.',
    tags: ['HTML','CSS', 'JavaScript', 'React', 'MongoDB', 'Express', 'Node.js', 'TailwindCSS', 'DaisyUI', 'Firebase'],
    link: 'https://drive.google.com/file/d/1QLmxtkfXK78V5z3fPYN6ngkPfDqyUugM/view?usp=drive_open'
  },
  {
    title: 'Certificate of Recognition',
    institution: 'National Childrens Task Force, Bangladesh (NCTF)',
    detail: 'As the Organizing Secretary of NCTF Rangpur, I played a key role in mobilizing youth and children to advocate for their rights and well-being.',
    tags: ['Leadership', 'Social Work', 'Community Outreach', 'Reporting'],
    link: 'https://drive.google.com/file/d/1keFnpeeuzao_l-QtAfm4GKr5wc0aNdvc/view?usp=sharing'
  },
  {
    title: 'School Ambassador Certificate',
    institution: 'ICT Olympiad, Bangladesh',
    detail: 'Represented my school as an ambassador for the ICT Olympiad, promoting technology education and encouraging students to participate in coding competitions.',
    tags: ['Ambassador', 'Technology Education', 'Coding Competitions'],
    link: 'https://drive.google.com/file/d/1HvsNQPENOba-1HYIr9NzHw6AzpG8JKeC/view?usp=sharing'
  }
];

export default function EducationExperience() {
  return (
    <>
      <section className="relative py-24 px-6 lg:px-12" id="education">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[120px] dark:bg-purple-900/10"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-600/8 rounded-full blur-[120px] dark:bg-pink-900/10"></div>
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
              Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Learning Path</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A structured view of my academic background and the modern technologies I’m building confidence with every day.
            </p>
          </motion.div>

          <motion.div
            className="rounded-[2rem] border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-surface-dark/70 backdrop-blur-xl p-8 shadow-xl shadow-purple-900/5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <i className="fa-solid fa-graduation-cap text-purple-600 dark:text-purple-400 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">A clear learning journey with strong academic roots</p>
                </div>
              </div>
            </div>

            <div className="relative pl-6">
              <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-orange-400"></div>
              {educationStops.map((item, index) => (
                <div key={index} className="relative mb-6 last:mb-0">
                  <div className="absolute -left-[1.625rem] top-4 h-4 w-4 rounded-full border-4 border-white dark:border-[#120b20] bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"></div>
                  <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white/90 dark:bg-[#120b20] p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                      <span className="text-sm font-medium text-purple-600 dark:text-purple-400">{item.period}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{item.institution}</p>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 px-6 lg:px-12" id="certificates">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-600/8 rounded-full blur-[120px] dark:bg-pink-900/10"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[120px] dark:bg-purple-900/10"></div>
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
              Certificates & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Credentials</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A snapshot of the skills and tools I’m actively learning and applying in modern web projects.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                className="flex h-full w-full flex-col rounded-[1.75rem] border border-gray-200 bg-white/80 p-6 shadow-xl shadow-pink-900/5 dark:border-gray-700/70 dark:bg-[#140b25]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm font-medium text-purple-600 dark:text-purple-400">{item.institution}</p>
                </div>

                <div className="flex-1 min-h-0 flex flex-col justify-between">
                  <div className="flex-1 overflow-y-auto pr-2">
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.detail}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/20 dark:text-purple-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      View Certificate
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="mt-5 cursor-not-allowed rounded-full border border-dashed border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-500 dark:border-gray-700 dark:text-gray-400"
                    >
                      View Certificate
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
