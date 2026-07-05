export const projects = [
  {
    id: 1,
    name: "FinEase",
    type: "Fullstack",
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
    github: "https://github.com/Jim2811/fin-ease-a10-client.git",
    image: "https://i.postimg.cc/XYYstyn9/image.png",
    challenges: [
      "Designing a clean dashboard for income and expense management without overwhelming the user.",
      "Keeping the statistics and charts accurate while managing multiple transaction entries.",
    ],
    improvements: [
      "Add recurring budget alerts and smart financial insights.",
      "Introduce dark/light theme presets and exportable reports.",
    ],
  },
  {
    id: 2,
    name: "TicketBari",
    type: "Fullstack",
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
    github: "https://github.com/Jim2811/ticket-bari-client-a11.git",
    image: "https://i.postimg.cc/CKNTy347/ticket-Bari.png",
    challenges: [
      "Building a secure role-based booking flow for users, vendors, and admins.",
      "Integrating payment handling and fraud flagging without sacrificing a smooth UI.",
    ],
    improvements: [
      "Add real-time booking notifications and analytics dashboards.",
      "Expand support for mobile-first ticket management and more payment options.",
    ],
  },
  {
    id: 3,
    name: "English Janala",
    type: "Front-End",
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
    challenges: [
      "Organizing vocabulary content in a friendly and searchable layout.",
      "Making the interface feel simple yet visually engaging for learners.",
    ],
    improvements: [
      "Add lesson progress tracking and interactive quizzes.",
      "Introduce audio pronunciation and personalized learning paths.",
    ],
  },
];
