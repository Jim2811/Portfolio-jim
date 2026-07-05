import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import ProjectDetails from "./components/ProjectDetails";
import { projects } from "./lib/projects";

const ErrorPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark px-6 text-center">
    <div className="max-w-md rounded-3xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-[#120b20]/80 p-8 shadow-xl">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Page Not Found</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        The page you are looking for does not exist. Return to the portfolio homepage to continue exploring.
      </p>
      <a
        href="/"
        className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20"
      >
        Go Home
      </a>
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/project/:projectId",
    element: <ProjectDetails projects={projects} />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

export default router;
