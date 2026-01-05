import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Link } from "react-router-dom";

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

  const projects = [
    {
      id: 1,
      name: "FinEase",
      brief:
        "FinEase is a money management site. Here you can add your old transactions, list your income & expense sources. It is useful because it helps you track your statistics.",
      stack: [
        "React",
        "MongoDB",
        "Express",
        "Firebase",
        "Axios",
        "Recharts",
        "TailwindCSS",
        "DaisyUI",
      ],
      image: "https://i.postimg.cc/X7mnQ62j/fin-Ease.png",
    },
    {
      id: 2,
      name: "TicketBari",
      brief:
        "TicketBari is a ticket booking site with role-based authentication. Users can buy tickets, vendors can add tickets, admins can approve/reject tickets and flag fraud vendors. Includes a role-based dashboard and integrated Stripe payment system.",
      stack: [
        "React",
        "TailwindCSS",
        "DaisyUI",
        "Express",
        "MongoDB",
        "Stripe API",
        "Firebase",
        "Axios",
        "Recharts",
        "TanStack Query",
      ],
      url: "",
      github: "",
      image: "https://i.postimg.cc/CKNTy347/ticket-Bari.png",
    },
    {
      id: 3,
      name: "English Janala",
      brief:
        "English Janala is a frontend project: an English learning platform. No authentication, but you can learn English vocabulary and use the search functionality to find desired words.",
      stack: ["HTML", "CSS", "JavaScript", "TailwindCSS"],
      url: "",
      github: "",
      image: "https://i.postimg.cc/jdJpqwXR/english-Janala.png",
    },
  ];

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

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
              className="flex"
            >
              <Card className="flex flex-col h-[520px] w-full bg-white dark:bg-[#160d29] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group">
                {/* Image */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Content */}
                <CardHeader className="p-6 flex flex-col flex-grow">
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {project.name}
                  </CardTitle>
                  <p className="text-gray-600 h-16 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {project.brief}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    {project.stack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs font-medium rounded-md bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300 border border-purple-100 dark:border-purple-800/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/project-${project.id}`}
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium text-center shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    View Details{" "}
                    <i className="fa-solid fa-arrow-right text-sm"></i>
                  </Link>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
