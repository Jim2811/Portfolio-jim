import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="relative py-24 px-6 lg:px-12 bg-surface-light/30 dark:bg-surface-dark/30 backdrop-blur-sm border-t border-gray-200/50 dark:border-gray-800/50" id="about">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Me</span></h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text-center max-w-3xl space-y-6">
            <motion.h3
              className="text-2xl font-bold text-gray-800 dark:text-gray-100"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              My Journey into <span className="text-purple-600 dark:text-purple-400">Web Development</span>
            </motion.h3>
            <motion.p
              className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg text-left sm:text-justify"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Hello! I'm Rukhsat, a passionate MERN Stack Developer. My journey began with a curiosity for how websites work, which led me to dive deep into the world of programming. I successfully completed an intensive web development bootcamp, where I built a strong foundation and honed my skills in creating robust applications.
            </motion.p>
            <motion.p
              className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg text-left sm:text-justify"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              I thrive on crafting modern, responsive, and user-friendly web applications. There's something magical about bringing creative ideas to life with clean code and pixel-perfect design. Currently, I'm expanding my horizons by learning <strong className="text-gray-900 dark:text-white font-semibold">Next.js</strong> to build even more performant and scalable web apps.
            </motion.p>
            <motion.p
              className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg text-left sm:text-justify"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              viewport={{ once: true }}
            >
              When I'm not coding, you can find me exploring new technologies, reading tech blogs, or enjoying some downtime with hobbies that keep my creativity flowing.
            </motion.p>
          </div>
          <motion.div
            className="pt-10"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            viewport={{ once: true }}
          >
            <div className="p-6 rounded-2xl bg-white dark:bg-[#110a1f] border border-gray-100 dark:border-gray-800 shadow-lg shadow-purple-900/5 hover:border-purple-500/50 transition-all group min-w-[200px] text-center">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2 group-hover:scale-110 transition-transform inline-block">8+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wide">Projects Completed</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}