// ===============================
// SKILLS SECTION LOGOS
// ===============================
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";

import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressLogo from "./assets/tech_logo/express.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import firebaseLogo from "./assets/tech_logo/firebase.png";
import cloudinaryLogo from "./assets/tech_logo/cloudinary.png";

import javaLogo from "./assets/tech_logo/java.png";
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import pythonLogo from "./assets/tech_logo/python.png";

import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import thunderLogo from "./assets/tech_logo/thunderclient.png";
import compassLogo from "./assets/tech_logo/mongodb_compass.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import cursorLogo from "./assets/tech_logo/cursor.png";

// ===============================
// ML / AI LOGOS
// ===============================
import mlLogo from "./assets/tech_logo/ml.png";
import dlLogo from "./assets/tech_logo/deeplearning.png";
import cnnLogo from "./assets/tech_logo/cnn.png";
import transferLogo from "./assets/tech_logo/transferlearning.png";
import dataAugLogo from "./assets/tech_logo/dataaugmentation.png";
import deployLogo from "./assets/tech_logo/deployment.png";
import sklearnLogo from "./assets/tech_logo/sklearn.png";
import pandasLogo from "./assets/tech_logo/pandas.png";
import opencvLogo from "./assets/tech_logo/opencv.png";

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
import breedLogo from "./assets/work_logo/breedAi.png";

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
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Firebase", logo: firebaseLogo },
      { name: "Cloudinary", logo: cloudinaryLogo },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "C", logo: cLogo },
      { name: "C++", logo: cppLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "ML / AI & Data Science",
    skills: [
      { name: "Machine Learning", logo: mlLogo },
      { name: "Deep Learning", logo: dlLogo },
      { name: "Convolutional Neural Networks (CNN)", logo: cnnLogo },
      { name: "Transfer Learning", logo: transferLogo },
      { name: "Data Augmentation", logo: dataAugLogo },
      { name: "Model Deployment", logo: deployLogo },
      { name: "Scikit-Learn", logo: sklearnLogo },
      { name: "Pandas", logo: pandasLogo },
      { name: "OpenCV", logo: opencvLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Thunder Client", logo: thunderLogo },
      { name: "MongoDB Compass", logo: compassLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Cursor AI", logo: cursorLogo },
    ],
  },
];

// ======================================================
// EXPERIENCE (PROJECT BASED)
// ======================================================
export const experiences = [
  {
    id: 0,
    role: "Full Stack Developer",
    company: "StyleHub – E-Commerce Platform",
    img: stylehubLogo,
    date: "2024",
    desc: "Built a full-stack MERN e-commerce platform with secure authentication, admin dashboard, Cloudinary image uploads, REST APIs, and responsive UI.",
    skills: [
      "React JS",
      "Node JS",
      "Express JS",
      "MongoDB",
      "Cloudinary",
      "Tailwind CSS",
    ],
  },
  {
    id: 1,
    role: "Frontend Developer",
    company: "AI Component Generator",
    img: aiGenLogo,
    date: "2025",
    desc: "Developed an AI-powered tool to generate React and Tailwind UI components using Gemini API, improving frontend productivity.",
    skills: ["React JS", "Tailwind CSS", "JavaScript", "Gemini API"],
  },
  {
    id: 2,
    role: "Machine Learning Engineer (Project)",
    company: "Image-based Breed Recognition & Spam Mail Classifier",
    img: spamLogo,
    date: "2025",
    desc: "Built ML models for image-based cattle breed recognition using CNN and Transfer Learning, and spam email classification using TF-IDF and Logistic Regression. Deployed models for real-world use.",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "CNN",
      "Transfer Learning",
      "Scikit-Learn",
      "Python",
      "OpenCV",
    ],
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
    desc: "Pursuing B.Tech in Computer Science Engineering with focus on Web Development, Machine Learning, and Software Engineering.",
  },
  {
    id: 1,
    img: schoolLogo,
    school:
      "Gramodaya Inter College, Rampur Sardha, Ayodhya (U.P.)",
    date: "2022 – 2023",
    degree: "XII (UP Board)",
    grade: "85.4%",
  },
  {
    id: 2,
    img: schoolLogo,
    school:
      "Gramodaya Inter College, Rampur Sardha, Ayodhya (U.P.)",
    date: "2020 – 2021",
    degree: "X (UP Board)",
    grade: "80.6%",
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
      "A full-stack MERN e-commerce platform with authentication, admin dashboard, Cloudinary image uploads, REST APIs, and responsive UI.",
    image: stylehubLogo,
    tags: [
      "React JS",
      "Node JS",
      "Express JS",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
    ],
    github: "https://github.com/Gaurav-Yadav04/E-commerce-Clothing-WebSite-",
    webapp: "https://stylehub-frontend-sigma.vercel.app/",
  },
  {
    id: 1,
    title: "AI Component Generator",
    description:
      "AI-powered tool to generate frontend UI components using React, Tailwind CSS, and Gemini API.",
    image: aiGenLogo,
    tags: ["React JS", "Tailwind CSS", "AI", "Gemini API"],
    github: "https://github.com/Gaurav-Yadav04/AI-Component-Generator",
    webapp: "",
  },
  {
    id: 2,
    title: "Spam Mail Classifier",
    description:
      "Machine learning project that classifies emails as Spam or Ham using TF-IDF Vectorizer and Logistic Regression.",
    image: spamLogo,
    tags: ["Python", "Machine Learning", "TF-IDF", "Scikit-Learn"],
    github: "https://github.com/Gaurav-Yadav04/Spam-mail-Classifier",
    webapp: "https://huggingface.co/spaces/gaurav5005/spam-mail",
  },
  {
    id: 3,
    title: "Image-based Breed Recognition for Cattle & Buffaloes of India",
    description:
      "Deep learning project using MobileNetV2 and CNN to identify Indian cattle breeds such as Gir, Jersey, and Sahiwal.",
    image: breedLogo,
    tags: [
      "Python",
      "Deep Learning",
      "CNN",
      "Transfer Learning",
      "OpenCV",
    ],
    github:
      "https://github.com/Gaurav-Yadav04/lmage-based-breed-recognition-for-cattle-and-buffaloes-of-India",
    webapp: "https://huggingface.co/spaces/gaurav5005/breedAi",
  },
];
