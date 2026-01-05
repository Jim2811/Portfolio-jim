import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import ProjectDetails from "./components/ProjectDetails";
const projects = [
  {
    id: 1,
    name: "FinEase",
        type:"Fullstack",
    Date: "October 2025",
    brief:
      "FinEase is a money management site. Here you can add your old transactions, list your income & expense sources. It is useful because it helps you track your statistics.",
    stack: [
      { icon: "fa-brands fa-react text-[#61DAFB]", text: "React.js" },
      { icon: "fa-solid fa-leaf text-[#47A248]", text: "MongoDB" },
      { icon: "fa-brands fa-js text-[#F7DF1E]", text: "Express" },
      { icon: "fa-brands fa-node text-[#68A063]", text: "Node.js" },
      { icon: "fa-solid fa-wind text-[#38B2AC]", text: "Tailwind CSS" },
      { icon: "fa-solid fa-chart-pie text-pink-500", text: "Recharts" },
      { icon: "fa-brands fa-firebase text-yellow-400", text: "Firebase" },
      { icon: "fa-solid fa-database text-purple-600", text: "Axios" },
      { icon: "fa-brands fa-css3-alt text-[#264de4]", text: "DaisyUI" },
    ],
    url: "https://fin-ease-b12-a10.netlify.app/", 
    github: "https://github.com/Jim2811/ticket-bari-client-a11.git", 
    image: "https://i.postimg.cc/X7mnQ62j/fin-Ease.png",
  },
  {
    id: 2,
    name: "TicketBari",
        type:"Fullstack",
    Date: "October 2025",
    brief:
      "TicketBari is a ticket booking site with role-based authentication. Users can buy tickets, vendors can add tickets, admins can approve/reject tickets and flag fraud vendors. Includes a role-based dashboard and integrated Stripe payment system.",
    stack: [
      { icon: "fa-brands fa-react text-[#61DAFB]", text: "React.js" },
      { icon: "fa-solid fa-wind text-[#38B2AC]", text: "Tailwind CSS" },
      { icon: "fa-brands fa-css3-alt text-[#264de4]", text: "DaisyUI" },
      { icon: "fa-brands fa-js text-[#F7DF1E]", text: "Express" },
      { icon: "fa-solid fa-leaf text-[#47A248]", text: "MongoDB" },
      { icon: "fa-brands fa-stripe text-blue-500", text: "Stripe API" },
      { icon: "fa-brands fa-firebase text-yellow-400", text: "Firebase" },
      { icon: "fa-solid fa-database text-purple-600", text: "Axios" },
      { icon: "fa-solid fa-chart-pie text-pink-500", text: "Recharts" },
      { icon: "fa-brands fa-tanstack text-[#FF6F61]", text: "TanStack Query" },
    ],
    url: "https://ticket-bari-b12-a11.netlify.app/",
    github: "https://github.com/Jim2811/fin-ease-a10-client.git",
    image: "https://i.postimg.cc/CKNTy347/ticket-Bari.png",
  },
  {
    id: 3,
    name: "English Janala",
    type:"Front-End",
    Date: "October 2025",
    brief:
      "English Janala is a frontend project: an English learning platform. No authentication, but you can learn English vocabulary and use the search functionality to find desired words.",
    stack: [
      { icon: "fa-brands fa-html5 text-orange-500", text: "HTML" },
      { icon: "fa-brands fa-css3-alt text-[#264de4]", text: "CSS" },
      { icon: "fa-brands fa-js text-[#F7DF1E]", text: "JavaScript" },
      { icon: "fa-solid fa-wind text-[#38B2AC]", text: "TailwindCSS" },
    ],
    url: "https://english-janala-cloned-by-jim.netlify.app/",
    github: "https://github.com/Jim2811/English-Janala.git",
    image: "https://i.postimg.cc/jdJpqwXR/english-Janala.png",
  },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/project-1",
    element: <ProjectDetails project={projects[0]} />,
  },
  {
    path: "/project-2",
    element: <ProjectDetails project={projects[1]} />,
  },
  {
    path: "/project-3",
    element: <ProjectDetails project={projects[2]} />,
  },
  {
    path: "*",
    element: <Error />,
  },
]);

export default router;
