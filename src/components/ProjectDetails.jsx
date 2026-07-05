import React, { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import CustomCursor from "../components/CustomCursor";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ProjectDetails = ({ projects }) => {
  const { projectId } = useParams();
  const project = projects.find((item) => String(item.id) === projectId);

  if (!project) {
    return <Navigate to="/" replace />;
  }
  useEffect(() => {
    // Theme handling
    const htmlElement = document.documentElement;
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      htmlElement.classList.add("dark");
    } else {
      htmlElement.classList.remove("dark");
    }

    const toggleButton = document.getElementById("theme-toggle");
    const toggleTheme = () => {
      htmlElement.classList.toggle("dark");
      localStorage.theme = htmlElement.classList.contains("dark")
        ? "dark"
        : "light";
    };
    toggleButton?.addEventListener("click", toggleTheme);
    return () => toggleButton?.removeEventListener("click", toggleTheme);
  }, []);

  return (
    <>
    <Navbar></Navbar>
      <div className="bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-100 font-body transition-colors duration-300 min-h-screen flex flex-col overflow-x-hidden">
        {/* Background elements */}
        <div className="fixed inset-0 z-0 pointer-events-none bg-grid"></div>
        <div className="fixed top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none dark:bg-purple-900/20"></div>
        <div className="fixed bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-pink-500/20 rounded-full blur-[100px] pointer-events-none dark:bg-pink-900/20"></div>

        {/* Main Content */}
        <main className="relative z-10 flex-grow flex flex-col">
          <section className="py-12 px-6 lg:px-12 relative min-h-screen">
            <div className="max-w-7xl mx-auto">
              {/* Back Button */}
              <div className="mb-10">
                <a
                  href="/#projects"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 group"
                >
                  <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                  <span>Back to Projects</span>
                </a>
              </div>

              {/* Project Info */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 mb-16 items-start">
                <div className="rounded-[2rem] border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-surface-dark/70 p-8 shadow-xl shadow-purple-900/5 backdrop-blur-xl">
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border border-purple-200 dark:border-purple-800/50">
                      {project.type}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">
                      {project.Date}
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl font-display font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                      {project.name}
                    </span>
                  </h1>

                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                    {project.brief}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white/80 dark:bg-[#120b20] p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">Project Type</p>
                      <p className="mt-1 font-semibold text-gray-900 dark:text-white">{project.type}</p>
                    </div>
                    <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white/80 dark:bg-[#120b20] p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">Timeline</p>
                      <p className="mt-1 font-semibold text-gray-900 dark:text-white">{project.Date}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none min-w-[180px] text-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:-translate-y-1 transition-all duration-300"
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square mr-2"></i>
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none min-w-[180px] text-center px-8 py-3.5 rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white font-semibold hover:border-purple-500 dark:hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 hover:-translate-y-1 transition-all duration-300"
                      >
                        <i className="fa-brands fa-github mr-2"></i>
                        GitHub
                      </a>
                    )}
                  </div>

                  {project.features?.length > 0 && (
                    <div className="mt-8 rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white/80 dark:bg-[#120b20] p-6">
                      <h3 className="text-base font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-4">
                        Key Features
                      </h3>
                      <ul className="grid gap-3 text-sm text-gray-700 dark:text-gray-200">
                        {project.features.map((feature, index) => (
                          <li key={index} className="flex gap-3">
                            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex-shrink-0"></span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="relative w-full h-[34rem] sm:h-[42rem] rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 dark:border-gray-700/40 bg-slate-950/10">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-contain object-center bg-slate-950/10"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-200">Featured Build</p>
                    <p className="mt-2 text-2xl font-bold text-white">{project.name}</p>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-20 space-y-8">
                <div className="rounded-[2rem] border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-surface-dark/70 backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-purple-900/5">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <i className="fa-solid fa-layer-group text-purple-600 dark:text-purple-400"></i>
                    Tech Stack
                  </h3>

                  <div className="flex flex-wrap gap-4">
                    {project.stack.map((tech, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#110a1f] rounded-lg border border-gray-100 dark:border-gray-700/50 shadow-sm"
                      >
                        <i className={`${tech.icon} text-lg`}></i>
                        <span className="font-medium dark:text-gray-200">
                          {tech.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-[1.5rem] border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-surface-dark/70 backdrop-blur-xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <i className="fa-solid fa-triangle-exclamation text-pink-500"></i>
                      Challenges Faced
                    </h3>
                    <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {project.challenges?.map((challenge, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="mt-2 h-2 w-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex-shrink-0"></span>
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[1.5rem] border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-surface-dark/70 backdrop-blur-xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <i className="fa-solid fa-arrow-trend-up text-purple-500"></i>
                      Future Improvements
                    </h3>
                    <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {project.improvements?.map((improvement, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="mt-2 h-2 w-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex-shrink-0"></span>
                          <span>{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Custom Cursor */}
        <CustomCursor />
      </div>
      <Footer></Footer>
    </>
  );
};

export default ProjectDetails;
