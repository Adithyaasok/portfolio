// portfolioData.js
// Central configuration and data source of truth for Adithya Asok Kumar's portfolio.

export const portfolioData = {
  personalInfo: {
    name: "Adithya Asok Kumar",
    title: "MCA Student • Software Developer",
    subtitle: "MCA Student • Python • Java • Machine Learning • Web Technologies • MySQL",
    location: "Alappuzha, Kerala",
    postalCode: "688523",
    country: "India",
    email: "adithya4842@gmail.com",
    phone: "+91-8590354842",

    // Core Positioning
    statusBadge: "Open to Internships & Software Roles",
    typingRoles: [
      "Machine Learning Solutions",
      "Software Development",
      "Web & Android Applications",
      "Practical Real-World Software"
    ],
    heroHeadline: "Building Practical Software & Intelligent Systems.",
    heroDescription:
      "MCA student at Muthoot Institute of Technology and Science (CGPA 9.11) building machine learning applications, web platforms, and Android/Java software with Python, Java, and MySQL.",
    objective:
      "Aims to build a successful professional career by seeking challenging opportunities in a reputed organization where I can apply my knowledge, skills, and capabilities for continuous learning, professional growth, and meaningful contribution towards organizational success.",
    aboutIntro:
      "I enjoy turning ideas into practical software solutions—from machine learning systems and full-stack web applications to Android apps and database-driven tools.",

    // Social / Professional Links
    gitHubUrl: "https://github.com/Adithyaasok",
    resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  },

  // Education from updated resume
  education: [
    {
      institution: "Muthoot Institute of Technology and Science",
      degree: "Masters in Computer Application (MCA)",
      duration: "2025 – 2027",
      score: "CGPA: 9.11",
      location: "Ernakulam, India",
      isPrimary: true,
      description:
        "Pursuing postgraduate studies with a strong academic record focused on machine learning, software engineering, web technologies, and database design."
    },
    {
      institution: "Naipunnya School of Management",
      degree: "Bachelor of Computer Application (BCA)",
      duration: "2022 – 2025",
      score: "CGPA: 8.18",
      location: "Alappuzha, India",
      isPrimary: true,
      description:
        "Built a solid undergraduate foundation in programming, data structures, relational databases, and object-oriented software development."
    },
    {
      institution: "VNSS SN Trusts Central School",
      degree: "Higher Secondary (CBSE)",
      duration: "2020 – 2022",
      score: "Percentage: 73%",
      location: "Alappuzha, India",
      isPrimary: false,
      description: "Science stream coursework with computer science foundations."
    },
    {
      institution: "St Joseph Public School, Pattanakad",
      degree: "High School (ICSE)",
      duration: "2020",
      score: "Percentage: 90.4%",
      location: "Alappuzha, India",
      isPrimary: false,
      description: "Secondary education with strong academic distinction."
    }
  ],

  // Categorized skills matching updated resume
  skills: {
    programming: ["C", "Python", "Java", "Object-Oriented Programming"],
    webDevelopment: ["HTML", "CSS", "JavaScript", "Flask", "Bootstrap 5", "Android (Java / XML)"],
    machineLearning: [
      "Machine Learning",
      "XGBoost",
      "Scikit-learn",
      "Signal Processing (MNE)"
    ],
    databases: ["MySQL", "Firebase", "Database Management (DBMS)", "JDBC"],
    professional: [
      "Communication",
      "Teamwork",
      "Leadership",
      "Time Management",
      "Adaptability",
      "Creativity"
    ]
  },

  // Projects matching updated resume & GitHub repositories
  projects: [
    {
      id: "braincare-ai",
      title: "BRAINCARE AI",
      category: "EEG Seizure Detection System",
      shortDescription:
        "An AI-powered clinical decision support system that analyzes multi-channel EEG recordings to automatically detect epileptic seizures, manage patient records, and generate diagnostic reports for medical professionals.",
      problem:
        "Manual review of long multi-channel EEG recordings is time-consuming and error-prone for clinicians, slowing down timely detection of epileptic seizure episodes.",
      solution:
        "Built an end-to-end clinical web platform combining MNE EEG signal preprocessing (187 engineered time & spectral features) with a calibrated XGBoost classifier, Flask backend, MySQL patient database, and Bootstrap 5 interface.",
      technologies: [
        "Python",
        "Flask",
        "XGBoost",
        "MySQL",
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap 5"
      ],
      isFeatured: true,
      architectureTitle: "BrainCare AI Inference Pipeline",
      architectureSteps: [
        "Raw .edf EEG Recording",
        "MNE Bandpass & 187 Features",
        "XGBoost Seizure Classifier",
        "Flask + MySQL Diagnostic Portal"
      ],
      features: [
        "Automated .edf EEG Analysis: Applies a 0.5–40.0 Hz bandpass filter and extracts 187 time and Welch PSD frequency features across 18 bipolar channels.",
        "Calibrated Seizure Detection: Classifies overlapping 4-second windows using a trained XGBoost model and pinpoints exact seizure timestamp intervals (MM:SS).",
        "Patient Record Management: Doctor login, patient CRUD registry, and historical EEG analysis tracking stored in MySQL.",
        "Diagnostic Reporting: Generates structured clinical summaries and seizure event reports for medical professionals."
      ],
      githubUrl: "https://github.com/Adithyaasok/BrainCare-AI",
      liveUrl: ""
    },
    {
      id: "campus-marketplace",
      title: "CAMPUS MARKETPLACE",
      category: "Android Application",
      shortDescription:
        "A peer-to-peer campus marketplace Android application built with Java, Firebase, and XML, featuring user authentication, product listings, search, filtering, and wishlist management.",
      problem:
        "Students on campus lack a dedicated, trusted platform to buy, sell, and discover second-hand academic books, electronics, and essentials within their college community.",
      solution:
        "Developed a native Android application in Java and XML powered by Firebase Authentication and real-time cloud storage, enabling seamless listings, category filtering, search, and wishlist tracking.",
      technologies: ["Java", "Android", "Firebase", "XML"],
      isFeatured: false,
      features: [
        "User Authentication: Secure student sign-up and login flow via Firebase Authentication.",
        "Product Listings & Discovery: Create, browse, search, and filter campus item listings in real time.",
        "Wishlist Management: Save and manage favorite items for quick follow-up.",
        "Responsive Android UI: Clean Material-inspired XML layouts optimized for mobile usability."
      ],
      githubUrl: "https://github.com/Adithyaasok/Campus-Marketplace",
      liveUrl: ""
    },
    {
      id: "snapshotspy",
      title: "SNAPSHOTSPY",
      category: "AI-Based Home Security System",
      shortDescription:
        "A Python-based AI home security system using face recognition to identify authorized and unknown visitors and send real-time alerts, integrated with MySQL, HTML, CSS, and JavaScript.",
      problem:
        "Conventional home surveillance passively records footage without distinguishing trusted household members from unrecognized visitors or raising immediate alerts.",
      solution:
        "Engineered a proactive local surveillance solution using Python facial recognition to match live webcam feeds against an authorized visitor database in MySQL and surface instant alerts on a web dashboard.",
      technologies: ["Python", "MySQL", "HTML", "CSS", "JavaScript"],
      isFeatured: false,
      features: [
        "Real-Time Face Recognition: Processes live camera streams to verify authorized individuals and flag unknown visitors.",
        "MySQL Visitor Logging: Records entry timestamps, recognition status, and visitor profiles automatically.",
        "Instant Alerting: Triggers real-time warnings when unrecognized faces appear.",
        "Web Dashboard: Clean browser interface for monitoring logs and managing the authorized roster."
      ],
      githubUrl: "https://github.com/Adithyaasok/snapshotspy",
      liveUrl: ""
    },
    {
      id: "hostelsync",
      title: "HOSTELSYNC",
      category: "Hostel Management System",
      shortDescription:
        "A Java-based hostel management system to manage student records, room allocation, fees, complaints, and leave requests with role-based access using Java Swing, MySQL, JDBC, and MVC architecture.",
      problem:
        "Manual hostel administration across spreadsheets and paper registers causes errors in room occupancy, fee tracking, and student leave approvals.",
      solution:
        "Architected a desktop application in Java 17 (Swing + FlatLaf) backed by MySQL and JDBC with dedicated role-based dashboards for Admins, Students, and Parents under a clean MVC/DAO design.",
      technologies: ["Java 17", "Java Swing", "MySQL", "JDBC", "Maven", "MVC", "FlatLaf"],
      isFeatured: false,
      features: [
        "Role-Based Dashboards: Separate authenticated workflows for Admins, Students, and Parents.",
        "Room Allocation & Reports: Tracks room capacity, handles room requests, and exports allocation summaries.",
        "Two-Stage Leave Approval: Routes leave applications from parent approval through admin review.",
        "Fees, Complaints & Alerts: Manages fee receipts, complaint ticketing, and priority broadcast alerts."
      ],
      githubUrl: "https://github.com/Adithyaasok/HostelSync",
      liveUrl: ""
    }
  ],

  // Updated certifications from resume
  certifications: [
    {
      title: "Cyber Security And Privacy",
      provider: "NPTEL Online Certification",
      badge: "Score: 96% • Elite + Gold • Top 1%",
      year: "2026",
      verificationUrl: `${import.meta.env.BASE_URL}nptel-cyber-security.pdf`
    },
    {
      title: "Cloud Computing",
      provider: "NPTEL Online Certification",
      badge: "Score: 80% • Elite + Silver",
      year: "2025",
      verificationUrl: `${import.meta.env.BASE_URL}nptel-cloud-computing.pdf`
    },
    {
      title: "BRICS Astronomy Data Science Training Programme",
      provider: "BRICS BALMS",
      badge: "Data Science Training",
      year: "2026",
      verificationUrl: `${import.meta.env.BASE_URL}balms-internship.pdf`
    },
    {
      title: "Python Certification",
      provider: "RISS Technologies",
      badge: "Programming",
      year: "2025",
      verificationUrl: `${import.meta.env.BASE_URL}python-certification.pdf`
    },
    {
      title: "E-Business Certification",
      provider: "Naipunnya / University of Kerala",
      badge: "E-Business",
      year: "2024",
      verificationUrl: ""
    }
  ],

  // Volunteer Experience / NCC
  leadership: {
    title: "Volunteer Experience & Leadership",
    role: "Active NCC Cadet (2022 – 2025)",
    description:
      "Successfully completed NCC 'B' and 'C' Certificate examinations under the National Cadet Corps—strengthening structured execution, team coordination, and accountability.",
    qualities: [
      { name: "Discipline", description: "Structured task execution, reliability, and ownership of deliverables." },
      { name: "Teamwork", description: "Collaborating across high-cohesion groups to meet shared objectives." },
      { name: "Leadership", description: "Guiding and mentoring fellow cadets during drills and camp operations." },
      { name: "Responsibility", description: "Handling assignments with integrity, consistency, and attention to detail." },
      { name: "Adaptability", description: "Staying composed and effective across changing technical and team environments." }
    ]
  }
};
