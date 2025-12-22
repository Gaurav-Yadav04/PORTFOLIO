// ===============================
// SKILLS SECTION LOGOS
// ===============================
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";

import nodejsLogo from "./assets/tech_logo/nodejs.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";

import javaLogo from "./assets/tech_logo/java.png";
import cLogo from "./assets/tech_logo/c.png";
import pythonLogo from "./assets/tech_logo/python.png";

import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";

// ===============================
// EDUCATION LOGOS
// ===============================
import ietLogo from "./assets/education_logo/iet.webp";
import schoolLogo from "./assets/education_logo/school.jpg";

// ===============================
// PROJECT LOGOS
// ===============================
import stylehubLogo from "./assets/work_logo/stylehub.png";
import aiGenLogo from "./assets/work_logo/aigen.png";
import spamLogo from "./assets/work_logo/spam.png";

// ======================================================
// SKILLS
// ======================================================
export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "MongoDB", logo: mongodbLogo },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "C", logo: cLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
    ],
  },
];

// ======================================================
// EXPERIENCE (PROJECT BASED)
// ======================================================
export const experiences = [
  {
    id: 0,
    role: "Full Stack Developer ",
    company: "StyleHub – E-Commerce Platform",
    img: stylehubLogo,
    date: "2024",
    desc: "Built a MERN stack based e-commerce clothing website with secure authentication, payment integration, admin panel, and responsive UI. Implemented product management, cart functionality, and REST APIs.",
    skills: [
      "React JS",
      "Node JS",
      "MongoDB",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    id: 1,
    role: "Frontend Developer",
    company: "AI Component Generator",
    img: aiGenLogo,
    date: "2025",
    desc: "Developed an AI-powered tool to instantly generate frontend UI components using React and Tailwind CSS. Integrated Gemini API to automate component creation and improve developer productivity.",
    skills: ["React JS", "Tailwind CSS", "JavaScript", "Gemini API"],
  },
  {
    id: 2,
    role: "Machine Learning Project",
    company: "Spam Mail Classifier",
    img: spamLogo,
    date: "2025",
    desc: "Created a machine learning model to classify emails as Spam or Ham using Logistic Regression and TF-IDF Vectorizer. Focused on text preprocessing and model accuracy.",
    skills: ["Python", "Machine Learning", "TF-IDF", "Logistic Regression"],
  },
];

// ======================================================
// EDUCATION
// ======================================================
export const education = [
  {
    id: 0,
    img: ietLogo,
    school:
      "Institute of Engineering & Technology, Dr. Ram Manohar Lohia Avadh University, Ayodhya",
    date: "Sep 2023 – 2027",
    degree: "B.Tech – Computer Science Engineering",
    desc: "Currently pursuing B.Tech in Computer Science Engineering with focus on Data Structures, Web Development, and Software Engineering.",
  },
  {
    id: 1,
    img: schoolLogo,
    school:
      "Gramodaya Inter College, Rampur Sardha, Ayodhya (U.P.)",
    date: "2022 – 2023",
    degree: "XII (UP Board)",
    grade: "85.4%",
    desc: "Completed senior secondary education with strong academic performance.",
  },
  {
    id: 2,
    img: schoolLogo,
    school:
      "Gramodaya Inter College, Rampur Sardha, Ayodhya (U.P.)",
    date: "2020 – 2021",
    degree: "X (UP Board)",
    grade: "80.6%",
    desc: "Completed high school education with strong academic performance.",
  },
];

// ======================================================
// PROJECTS
// ======================================================
export const projects = [
  {
    id: 0,
    title: "StyleHub – E-Commerce Clothing Website",
    description:
      "A MERN stack based e-commerce platform for online clothing shopping with authentication, payment integration, admin dashboard, and responsive UI.",
    image: stylehubLogo,
    tags: ["React JS", "Node JS", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Gaurav-Yadav04/E-commerce-Clothing-WebSite-",
    webapp: "https://stylehub-frontend-sigma.vercel.app/",
  },
  {
    id: 1,
    title: "AI Component Generator",
    description:
      "An AI-powered tool to generate frontend UI components instantly using React, Tailwind CSS, and Gemini API.",
    image: aiGenLogo,
    tags: ["React JS", "Tailwind CSS", "AI", "Gemini API"],
    github: "https://github.com/Gaurav-Yadav04/AI-Component-Generator",
    webapp: "",
  },
  {
    id: 2,
    title: "Spam Mail Classifier",
    description:
      "A machine learning project that classifies emails as Spam or Ham using Logistic Regression and TF-IDF Vectorizer.",
    image: spamLogo,
    tags: ["Python", "Machine Learning", "TF-IDF"],
    github: "https://github.com/Gaurav-Yadav04/Spam-mail-Classifier",
    webapp: "https://huggingface.co/spaces/gaurav5005/spam-mail",
  },
  {
    id: 3,
    title: "Image-based Breed Recognition for Cattle & Buffaloes of India!",
    description:
      "Using a Hybrid MobileNetV2 + Custom CNN, this deep-learning marvel can currently identify 3 key breeds:Gir,Jersy,Sahiwal",
    image: spamLogo,
    tags: ["Python", "Data Augmentation", "CNN", "Transfer Learning", "Deep Learning", "OpenCV" , "mobileNetV2"],
    github: "https://github.com/Gaurav-Yadav04/lmage-based-breed-recognition-for-cattle-and-buffaloes-of-India",
    webapp: "https://huggingface.co/spaces/gaurav5005/breedAi",
  },
];
