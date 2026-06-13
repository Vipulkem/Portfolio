// Central data file — edit this to update content across the site.

export const profile = {
  name: "Vipul Kem",
  roles: ["Data Analyst", "Business Analyst", "Data Science Enthusiast"],
  location: "Meerut, Uttar Pradesh, India",
  email: "Vipulkem@gmail.com",
  phone: "+91 9690917465",
  whatsapp: "https://wa.me/919690917465",
  resumeUrl: "/assets/Vipul_Kem_Resume.pdf",
  intro:
    "I turn raw, messy datasets into clear, decision-ready insight. With a foundation in Python, SQL, Power BI, and machine learning, I focus on data cleaning, exploratory analysis, dashboard development, and predictive modeling — helping teams see what their numbers are actually saying.",
  objective:
    "Seeking an entry-level Data Analyst / Data Scientist role where I can apply analytical thinking, statistical modeling, and visualization skills to solve real business problems and support data-driven decisions.",
};

export const socials = [
  { label: "LinkedIn", url: "https://linkedin.com/in/vipulkem", icon: "Linkedin" },
  { label: "GitHub", url: "https://github.com/Vipulkem", icon: "Github" },
  { label: "Kaggle", url: "https://kaggle.com/vipulkem", icon: "Boxes" },
  { label: "LeetCode", url: "https://leetcode.com/u/VipulKem/", icon: "Code2" },
  { label: "HackerRank", url: "https://www.hackerrank.com/profile/VipulKem", icon: "Trophy" },
  { label: "Medium", url: "https://medium.com/@vipulkem", icon: "BookOpen" },
  { label: "Email", url: "mailto:Vipulkem@gmail.com", icon: "Mail" },
  { label: "WhatsApp", url: "https://wa.me/919690917465", icon: "MessageCircle" },
];

export const strengths = [
  "Translating raw, messy data into clear, actionable insights",
  "Strong grasp of statistics and exploratory data analysis (EDA)",
  "End-to-end ML workflow: cleaning, feature engineering, modeling, deployment",
  "Building interactive dashboards that non-technical stakeholders actually use",
  "Self-driven learner — 5+ certifications and 100+ DSA problems solved",
];

export const skillGroups = [
  {
    title: "Programming Languages",
    icon: "Code2",
    items: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 },
      { name: "NumPy / Pandas", level: 88 },
    ],
  },
  {
    title: "Analytics Tools",
    icon: "BarChart3",
    items: [
      { name: "Power BI", level: 85 },
      { name: "Excel", level: 88 },
      { name: "Matplotlib / Seaborn", level: 85 },
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: "BrainCircuit",
    items: [
      { name: "Regression & Predictive Modeling", level: 80 },
      { name: "CNN / ANN (Deep Learning)", level: 70 },
      { name: "NLP", level: 65 },
      { name: "Feature Engineering", level: 82 },
    ],
  },
  {
    title: "Data Processing & Tools",
    icon: "Database",
    items: [
      { name: "Data Cleaning & Preprocessing", level: 90 },
      { name: "Web Scraping (Selenium, bs4)", level: 80 },
      { name: "MySQL", level: 78 },
      { name: "Flask / Streamlit", level: 75 },
    ],
  },
  {
    title: "Soft Skills",
    icon: "Users",
    items: [
      { name: "Analytical Thinking", level: 92 },
      { name: "Problem Solving", level: 90 },
      { name: "Communication & Storytelling with Data", level: 85 },
      { name: "Attention to Detail", level: 90 },
    ],
  },
];

export const projects = [
  {
    title: "Insurance Price Predictor",
    subtitle: "End-to-End ML Application",
    description:
      "Built a full machine learning pipeline to estimate insurance costs in real time. Covered data collection, cleaning, EDA, feature engineering, and model selection before shipping a live web app.",
    insights: [
      "Identified age, BMI, and smoking status as the strongest cost drivers",
      "Compared multiple regression models, selecting the best by RMSE and R²",
      "Deployed a live Streamlit app for real-time cost estimation",
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Regression"],
    github: "https://github.com/Vipulkem",
    demo: null,
  },
  {
    title: "Smartphone Price Dashboard",
    subtitle: "Web Scraping + Power BI Dashboard",
    description:
      "Automated extraction of smartphone pricing data from dynamic and static websites, then transformed it into a structured dataset for interactive analysis.",
    insights: [
      "Automated data collection using Selenium and BeautifulSoup",
      "Transformed raw scraped data into a clean, structured dataset",
      "Built an interactive Power BI dashboard to track price trends",
    ],
    tech: ["Selenium", "BeautifulSoup", "Python", "Power BI"],
    github: "https://github.com/Vipulkem",
    demo: null,
  },
  {
    title: "Student Screen Time & Academic Performance Analysis",
    subtitle: "Exploratory Data Analysis",
    description:
      "Analyzed a student lifestyle dataset to study how screen time, study habits, and sleep patterns relate to academic performance.",
    insights: [
      "Cleaned and preprocessed lifestyle data with Pandas and NumPy",
      "Visualized relationships between habits and CGPA using Matplotlib & Seaborn",
      "Found high digital usage with relatively stable academic performance",
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    github: "https://github.com/Vipulkem",
    demo: null,
  },
];

export const experience = [
  {
    role: "Data Science Intern",
    org: "Uplyx",
    location: "India",
    period: "Apr 2026 — Jul 2026",
    points: [
      "Worked on real-world data science tasks applying Python and analytical workflows",
      "Contributed to data cleaning, EDA, and model-building tasks as part of a project team",
      "Gained hands-on exposure to end-to-end data science project execution",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Application (BCA)",
    school: "Swami Vivekanand Subharti University",
    location: "Meerut",
    period: "2022 — 2025",
  },
];

export const certifications = [
  { name: "Operating Systems", issuer: "NPTEL", url: null },
  { name: "Python: Basic to Advance", issuer: "Aptron", url: null },
  { name: "Generative AI Mastermind", issuer: "Outskill", url: null },
  { name: "Basic Python", issuer: "HackerRank", url: "https://www.hackerrank.com/profile/VipulKem" },
  { name: "MS Excel", issuer: "Mind Luster", url: null },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte (Forage)", url: null },
];

export const achievements = [
  {
    title: "100+ DSA Problems Solved",
    platform: "LeetCode",
    url: "https://leetcode.com/u/VipulKem/",
  },
  {
    title: "5 Star Python Badge",
    platform: "HackerRank",
    url: "https://www.hackerrank.com/profile/VipulKem",
  },
];

export const stats = [
  { label: "Projects Completed", value: 3, suffix: "+" },
  { label: "Technologies Used", value: 15, suffix: "+" },
  { label: "Certifications Earned", value: 6, suffix: "" },
  { label: "Internship Experience", value: 1, suffix: "" },
];

export const testimonials = [
  {
    name: "Add a teammate or mentor",
    role: "Role / Company",
    quote:
      "Placeholder — add a short quote about working with Vipul once available.",
  },
  {
    name: "Add a recruiter or professor",
    role: "Role / Institution",
    quote:
      "Placeholder — add feedback on Vipul's analytical work or coursework here.",
  },
];
