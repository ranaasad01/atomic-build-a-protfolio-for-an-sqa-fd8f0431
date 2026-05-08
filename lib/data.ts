export const personalInfo = {
  name: "Alex Morgan",
  title: "Software Quality Assurance Engineer",
  tagline: "Ensuring software excellence through rigorous testing, automation, and quality-driven processes.",
  email: "alex.morgan@email.com",
  phone: "+1 (555) 234-5678",
  location: "San Francisco, CA",
  linkedin: "https://linkedin.com/in/alexmorgan-sqa",
  github: "https://github.com/alexmorgan-sqa",
  resumeUrl: "/resume.pdf",
  avatar: "https://images.squarespace-cdn.com/content/v1/576bdeb69de4bb52676104fe/1559064103456-VFXVMWTHM0ZXED5RW7IO/software-engineer-headshots-2.jpg",
  bio: `I'm a passionate Software Quality Assurance Engineer with 5+ years of experience in manual and automated testing across web, mobile, and API layers. I specialize in building robust test automation frameworks that catch bugs before they reach production.

My approach combines deep technical expertise with a quality-first mindset — I work closely with developers, product managers, and stakeholders to embed quality throughout the entire software development lifecycle. I've helped teams reduce regression time by 70% and increase release confidence through comprehensive test coverage.

When I'm not writing test scripts, I'm contributing to open-source QA tools, mentoring junior testers, and staying current with the latest testing methodologies and tools.`,
  highlights: [
    { label: "Years Experience", value: "5+" },
    { label: "Bugs Reported", value: "2,400+" },
    { label: "Test Cases Written", value: "10,000+" },
    { label: "Automation Coverage", value: "85%" },
  ],
};

export const skills = [
  {
    category: "Test Automation",
    icon: "⚙️",
    items: [
      { name: "Selenium WebDriver", level: 95 },
      { name: "Cypress", level: 90 },
      { name: "Playwright", level: 85 },
      { name: "TestNG / JUnit", level: 88 },
      { name: "Appium", level: 75 },
    ],
  },
  {
    category: "API Testing",
    icon: "🔌",
    items: [
      { name: "Postman", level: 95 },
      { name: "REST Assured", level: 85 },
      { name: "SoapUI", level: 78 },
      { name: "Karate DSL", level: 72 },
    ],
  },
  {
    category: "Bug Tracking & Management",
    icon: "🐛",
    items: [
      { name: "JIRA", level: 98 },
      { name: "Bugzilla", level: 80 },
      { name: "Azure DevOps", level: 85 },
      { name: "TestRail", level: 88 },
    ],
  },
  {
    category: "CI/CD & DevOps",
    icon: "🚀",
    items: [
      { name: "Jenkins", level: 82 },
      { name: "GitHub Actions", level: 88 },
      { name: "Docker", level: 75 },
      { name: "GitLab CI", level: 78 },
    ],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    items: [
      { name: "Python", level: 88 },
      { name: "Java", level: 82 },
      { name: "JavaScript / TypeScript", level: 85 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    category: "Testing Methodologies",
    icon: "📋",
    items: [
      { name: "Agile / Scrum", level: 95 },
      { name: "BDD / TDD", level: 88 },
      { name: "Performance Testing", level: 80 },
      { name: "Security Testing", level: 72 },
    ],
  },
];

export const toolBadges = [
  "Selenium", "Cypress", "Playwright", "Postman", "JIRA", "TestNG",
  "Appium", "Jenkins", "Docker", "Python", "Java", "JavaScript",
  "REST Assured", "TestRail", "GitHub Actions", "Azure DevOps",
  "JMeter", "SoapUI", "BDD/Gherkin", "SQL",
];

export const experiences = [
  {
    id: 1,
    role: "Senior QA Automation Engineer",
    company: "TechNova Solutions",
    location: "San Francisco, CA",
    duration: "Jan 2022 – Present",
    type: "Full-time",
    logo: "/images/technova-company-logo.jpg",
    responsibilities: [
      "Led the design and implementation of a Cypress-based E2E automation framework, reducing regression testing time by 70%.",
      "Architected a Page Object Model (POM) framework in Selenium + Java covering 1,200+ test cases across 3 product lines.",
      "Integrated automated test suites into CI/CD pipelines using Jenkins and GitHub Actions for continuous quality gates.",
      "Mentored a team of 4 junior QA engineers on automation best practices, code reviews, and test strategy.",
      "Collaborated with cross-functional teams in Agile sprints to define acceptance criteria and shift-left testing.",
      "Performed API testing using Postman and REST Assured, achieving 95% API endpoint coverage.",
    ],
  },
  {
    id: 2,
    role: "QA Engineer",
    company: "Cloudify Inc.",
    location: "Austin, TX",
    duration: "Mar 2020 – Dec 2021",
    type: "Full-time",
    logo: "/images/cloudify-company-logo.jpg",
    responsibilities: [
      "Designed and executed comprehensive test plans, test cases, and test scripts for a SaaS cloud management platform.",
      "Performed functional, regression, integration, and UAT testing across web and mobile applications.",
      "Reported and tracked 800+ bugs in JIRA with detailed reproduction steps, severity ratings, and root cause analysis.",
      "Developed Python-based automation scripts for data validation and database testing using SQL queries.",
      "Conducted performance testing using JMeter, identifying bottlenecks that improved page load time by 40%.",
      "Participated in daily standups, sprint planning, and retrospectives as an embedded QA in Agile teams.",
    ],
  },
  {
    id: 3,
    role: "Junior QA Analyst",
    company: "DigitalEdge Agency",
    location: "Remote",
    duration: "Jun 2019 – Feb 2020",
    type: "Full-time",
    logo: "/images/digitaledge-agency-logo.jpg",
    responsibilities: [
      "Executed manual test cases for web applications across multiple browsers and devices.",
      "Created and maintained test documentation including test plans, test cases, and bug reports.",
      "Performed exploratory testing to uncover edge cases and usability issues.",
      "Collaborated with developers to reproduce and verify bug fixes in staging environments.",
      "Assisted in setting up basic Selenium automation scripts for smoke testing.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Automation Framework",
    description:
      "Built a comprehensive Selenium + Java automation framework for a large e-commerce platform with 1,500+ test cases covering checkout flows, product search, user authentication, and payment processing.",
    tags: ["Selenium", "Java", "TestNG", "Maven", "Jenkins", "Allure Reports"],
    category: "Automation",
    github: "https://github.com/alexmorgan-sqa/ecommerce-automation",
    demo: null,
    image: "https://cdn.prod.website-files.com/64b7ba4dc9375b7b74b2135e/6878afe3c8335f3654cd7297_01.webp",
    highlights: ["1,500+ test cases", "70% regression time reduction", "CI/CD integrated"],
  },
  {
    id: 2,
    title: "API Testing Suite — FinTech Platform",
    description:
      "Developed a complete REST API testing suite using Postman and Newman for a financial technology platform, covering 200+ endpoints with data-driven tests, schema validation, and automated reporting.",
    tags: ["Postman", "Newman", "JavaScript", "GitHub Actions", "JSON Schema"],
    category: "API Testing",
    github: "https://github.com/alexmorgan-sqa/fintech-api-tests",
    demo: null,
    image: "https://testersdock.b-cdn.net/wp-content/uploads/2021/02/cypress-cucumber-pre-processor-added-to-package-json-.png",
    highlights: ["200+ endpoints", "Schema validation", "Automated CI reports"],
  },
  {
    id: 3,
    title: "Cypress BDD Test Suite",
    description:
      "Implemented a Behavior-Driven Development test suite using Cypress and Cucumber for a healthcare web application, enabling non-technical stakeholders to understand and contribute to test scenarios.",
    tags: ["Cypress", "Cucumber", "BDD", "TypeScript", "GitHub Actions"],
    category: "Automation",
    github: "https://github.com/alexmorgan-sqa/cypress-bdd-healthcare",
    demo: "https://alexmorgan-sqa.github.io/cypress-bdd-healthcare",
    image: "https://artoftesting.com/wp-content/uploads/2020/02/performance-testing-type-image-819x1024.png",
    highlights: ["BDD/Gherkin specs", "Healthcare domain", "Stakeholder-friendly"],
  },
  {
    id: 4,
    title: "Performance Testing — Load & Stress",
    description:
      "Designed and executed performance test scenarios using Apache JMeter for a high-traffic SaaS application, identifying critical bottlenecks and providing optimization recommendations that improved throughput by 45%.",
    tags: ["JMeter", "Performance Testing", "Load Testing", "Grafana", "InfluxDB"],
    category: "Performance",
    github: "https://github.com/alexmorgan-sqa/performance-testing-saas",
    demo: null,
    image: "https://imagedelivery.net/PVooPtpJE-25QaNkbEuXvw/4cc3bf94-a501-4ee8-32b0-060d6aba6600/gamma=0",
    highlights: ["10,000 concurrent users", "45% throughput improvement", "Real-time dashboards"],
  },
  {
    id: 5,
    title: "Mobile App Testing — Appium Framework",
    description:
      "Created a cross-platform mobile automation framework using Appium for both iOS and Android applications, covering critical user journeys for a retail mobile app with 500+ automated test cases.",
    tags: ["Appium", "Python", "iOS", "Android", "pytest", "BrowserStack"],
    category: "Mobile",
    github: "https://github.com/alexmorgan-sqa/mobile-appium-framework",
    demo: null,
    image: "https://www.slideteam.net/wp/wp-content/uploads/2025/06/project-status-quality-assurance-dashboard.png",
    highlights: ["iOS & Android", "500+ test cases", "BrowserStack cloud"],
  },
  {
    id: 6,
    title: "QA Dashboard & Metrics Tracker",
    description:
      "Built a custom QA metrics dashboard using Python and Streamlit that aggregates test results from JIRA, TestRail, and Jenkins to provide real-time quality insights, defect trends, and release readiness reports.",
    tags: ["Python", "Streamlit", "JIRA API", "TestRail API", "Pandas", "Plotly"],
    category: "Tooling",
    github: "https://github.com/alexmorgan-sqa/qa-metrics-dashboard",
    demo: "https://qa-metrics-demo.streamlit.app",
    image: "https://istqb.org/wp-content/uploads/2024/10/istqb-ctfl-4-logo.jpg",
    highlights: ["Real-time metrics", "Multi-tool integration", "Release readiness"],
  },
];

export const certifications = [
  {
    id: 1,
    name: "ISTQB Certified Tester — Foundation Level",
    issuer: "ISTQB",
    date: "March 2021",
    credentialId: "CTFL-2021-US-12345",
    badge: "🏆",
    color: "from-blue-500 to-cyan-500",
    url: "#",
  },
  {
    id: 2,
    name: "ISTQB Certified Tester — Advanced Level Test Analyst",
    issuer: "ISTQB",
    date: "November 2022",
    credentialId: "CTAL-TA-2022-US-67890",
    badge: "🥇",
    color: "from-purple-500 to-blue-500",
    url: "#",
  },
  {
    id: 3,
    name: "Selenium WebDriver with Java — Advanced",
    issuer: "Udemy / Verified Certificate",
    date: "June 2020",
    credentialId: "UC-selenium-adv-2020",
    badge: "⚙️",
    color: "from-green-500 to-teal-500",
    url: "#",
  },
  {
    id: 4,
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "August 2023",
    credentialId: "AWS-CCP-2023-ALEX",
    badge: "☁️",
    color: "from-orange-500 to-yellow-500",
    url: "#",
  },
  {
    id: 5,
    name: "Certified Agile Tester (CAT)",
    issuer: "iSQI",
    date: "January 2022",
    credentialId: "CAT-iSQI-2022-AM",
    badge: "🔄",
    color: "from-pink-500 to-rose-500",
    url: "#",
  },
  {
    id: 6,
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "April 2023",
    credentialId: "POSTMAN-EXPERT-2023",
    badge: "🔌",
    color: "from-cyan-500 to-blue-500",
    url: "#",
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Science in Computer Science",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA",
    duration: "2015 – 2019",
    gpa: "3.7 / 4.0",
    highlights: [
      "Specialization in Software Engineering",
      "Dean's List — 3 consecutive semesters",
      "Senior Capstone: Automated Testing Framework for Distributed Systems",
    ],
  },
];
