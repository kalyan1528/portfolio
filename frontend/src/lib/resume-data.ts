export const profile = {
  name: "Jadpoad Kalyan",
  location: "Hyderabad, India",
  phone: "+91 7981636752",
  email: "kalyanjadpoad@gmail.com",
  linkedin: "https://linkedin.com/in/kalyan-jadpoad",
  github: "https://github.com/kalyan1528",
  title: "B.Tech CSE (AI & ML) Student | Software Development & AI/ML",
  summary:
    "Fourth-year B.Tech CSE (AI & ML) student with hands-on experience in software development, machine learning, and NLP systems. Proficient in Python, Java, SQL, and OOP principles with a solid foundation in Data Structures & Algorithms and DBMS. Experienced in building LLM-based applications and deploying ML models through real-world projects and internships.",
  goal:
    "Eager to contribute to technology-driven teams through a Software Development Apprenticeship."
};

export const skills = {
  "Programming Languages": ["Python", "Java"],
  "AI/ML": ["Machine Learning", "NLP", "Scikit-learn", "Large Language Models (LLMs)", "Pandas", "NumPy", "Matplotlib"],
  "Web Development": ["HTML", "CSS", "JavaScript"],
  Databases: ["MySQL", "MongoDB", "SQL"],
  Tools: ["Git", "GitHub", "Google Colab"],
  Technologies: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Database Management Systems (DBMS)"]
};

export const skillLevels: Record<string, number> = {
  Python: 92,
  Java: 84,
  "Machine Learning": 88,
  NLP: 84,
  "Scikit-learn": 86,
  "Large Language Models (LLMs)": 82,
  Pandas: 88,
  NumPy: 86,
  Matplotlib: 84,
  HTML: 86,
  CSS: 84,
  JavaScript: 82,
  MySQL: 84,
  MongoDB: 80,
  SQL: 86,
  Git: 82,
  GitHub: 84,
  "Google Colab": 86,
  "Data Structures & Algorithms (DSA)": 84,
  "Object-Oriented Programming (OOP)": 86,
  "Database Management Systems (DBMS)": 84
};

export const education = [
  {
    degree: "B.Tech - Computer Science Engineering (AI & ML)",
    institution: "Malla Reddy Engineering College, Hyderabad",
    result: "CGPA: 8.14/10",
    date: "Expected June 2027"
  },
  {
    degree: "Intermediate (PCM)",
    institution: "Krishnaveni Arts & Science Junior College",
    result: "868/1000 (86.8%)",
    date: ""
  },
  {
    degree: "SSC",
    institution: "Mont Fort High School",
    result: "CGPA: 9.7/10",
    date: ""
  }
];

export const experience = [
  {
    role: "AI Solutions Architect Intern",
    company: "Yuva Intern",
    duration: "2025",
    responsibilities: [
      "Developed AI-based software solutions for real-world problem-solving scenarios using Python and ML frameworks.",
      "Designed and implemented end-to-end machine learning workflows by applying OOP principles and DSA techniques.",
      "Collaborated on model evaluation strategies to improve system performance across multiple use cases."
    ]
  },
  {
    role: "Data Visualization Intern",
    company: "Industry Internship",
    duration: "2024",
    responsibilities: [
      "Built interactive dashboards and data visualizations using Pandas and Matplotlib to surface actionable insights.",
      "Analyzed structured datasets using SQL and DBMS concepts, delivering clear findings to stakeholders.",
      "Strengthened proficiency in Python data tools through hands-on application across diverse real-world datasets."
    ]
  }
];

export const projects = [
  {
    title: "AI Chatbot Using LLMs",
    technologies: ["Python", "LLMs", "NLP", "JavaScript"],
    description: "A context-aware AI chatbot for real-time, intelligent conversations.",
    features: [
      "Built a context-aware AI chatbot using large language models and NLP for real-time, intelligent conversations.",
      "Implemented user authentication, session management, and a responsive frontend UI using JavaScript.",
      "Integrated a domain-specific knowledge base to improve response accuracy and reduce model hallucinations."
    ],
    impact: "Improved response accuracy and reduced model hallucinations through a domain-specific knowledge base.",
    image: "LLM conversation intelligence",
    github: "",
    demo: ""
  },
  {
    title: "Car Price Prediction Using Machine Learning",
    technologies: ["Python", "Scikit-learn", "HTML", "CSS", "JavaScript"],
    description: "A regression-based ML application that predicts car prices from vehicle features.",
    features: [
      "Developed a regression-based ML model to predict car prices from key vehicle features using Scikit-learn.",
      "Deployed a web application enabling real-time price predictions via a user-friendly HTML/CSS/JavaScript interface.",
      "Applied feature engineering and OOP design patterns to improve model accuracy and code maintainability."
    ],
    impact: "Enabled real-time vehicle price predictions through a web application interface.",
    image: "Predictive machine learning dashboard",
    github: "",
    demo: ""
  }
];

export const certifications = [
  "Microsoft Certified: Azure AI Fundamentals (Microsoft)",
  "Python Training (Tech Augusta Pvt Ltd)",
  "Data Structures Training (Tech Augusta Pvt Ltd)",
  "Data Visualization Using Python (Industry Internship)",
  "AI Solutions Architect (Yuva Intern)"
];

export const achievements = [
  "CGPA 8.14/10 in B.Tech Computer Science Engineering (AI & ML).",
  "868/1000 (86.8%) in Intermediate (PCM).",
  "CGPA 9.7/10 in SSC.",
  "Built LLM-based and machine learning projects using resume-listed AI/ML and web technologies."
];
