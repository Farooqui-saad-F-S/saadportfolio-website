export const profile = {
  name: "Saad Farooqui",
  role: "B.Sc. IT student and aspiring MERN stack developer",
  email: "farooquisaad153@gmail.com",
  github: { url: "https://github.com/Farooqui-saad-F-S", label: "Farooqui-saad-F-S" },
  linkedin: { url: "https://www.linkedin.com/in/saad-farooqui-836959402/", label: "Saad Farooqui" },
  resume: "/Saad-Farooqui-Resume.pdf",
}

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

export const focusAreas = [
  "Clean and responsive user interfaces",
  "JavaScript problem solving",
  "Working with frontend and backend APIs",
  "Debugging and improving existing features",
  "Git and GitHub based development",
]

export const skillGroups = [
  {
    level: "Strong foundation",
    title: "Core Web",
    skills: ["HTML5", "CSS3", "JavaScript ES6+", "Responsive Design"],
  },
  {
    level: "Working knowledge",
    title: "Development Tools",
    skills: ["Git", "GitHub", "VS Code", "REST APIs", "Tailwind CSS"],
  },
  {
    level: "Currently improving",
    title: "MERN Stack",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
]

export const projects = [
  {
    title: "ClientDesk",
    type: "Team project",
    featured: true,
    description:
      "A team web application for agencies, freelancers and local retailers. I have worked on inventory-related features, UI improvements, integrations and debugging while learning how a larger MERN project is structured.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Git"],
  },
  {
    title: "EcoLens",
    type: "College project",
    description:
      "An environmental awareness project focused on making air and water quality information easier to understand through a clean interface, educational content and visualizations.",
    tags: ["React", "Tailwind CSS", "APIs"],
    link: "https://ecolensairwater.netlify.app/",
  },
  {
    title: "Task Manager",
    type: "JavaScript",
    description: "A browser-based task manager built using HTML, CSS, JavaScript and LocalStorage.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://super-task-manager.netlify.app/",
  },
  {
    title: "Snake Game",
    type: "JavaScript",
    description: "A classic browser game created to practice JavaScript logic, events and DOM updates.",
    tags: ["JavaScript", "DOM"],
    link: "https://farooqui-saad-f-s.github.io/Snake-Game/",
  },
  {
    title: "Spotify Clone",
    type: "Frontend",
    description: "A responsive Spotify-inspired interface created to practice frontend layout and styling.",
    tags: ["HTML", "CSS", "Responsive"],
    link: "https://spotify-clone.farooquisaad.workers.dev/",
  },
]

// Values for the radar chart on the Skills section (0-100). Edit these to match your own level.
export const radarSkills = [
  { skill: "HTML & CSS", level: 85 },
  { skill: "JavaScript", level: 80 },
  { skill: "TailwindCSS", level: 75 },
  { skill: "Git", level: 72 },
  { skill: "React", level: 55 },
  { skill: "Node.js", level: 45 },
  { skill: "MongoDB", level: 35 },
]
