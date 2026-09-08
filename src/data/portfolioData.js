// portfolioData.js
// Central configuration and data source of truth for Adithya Asok Kumar's portfolio.
// Update this file to change contact details, project info, certifications, or links.

export const portfolioData = {
  personalInfo: {
    name: "Adithya Asok Kumar",
    title: "MCA Student • Aspiring Software Developer",
    subtitle: "MCA Student • Aspiring Software Developer • Python • Java • Web Technologies",
    location: "Alappuzha, Kerala, India",
    postalCode: "688523",
    email: "adithyaasokkumarl@gmail.com",
    phone: "+91-8590354842",
    
    // Core Positioning
    heroHeadline: "Building Practical Software for Real-World Problems.",
    heroDescription: "I build practical software solutions using Python, Java, SQL, web technologies, and machine learning, with a focus on solving real-world problems.",
    aboutIntro: "I enjoy turning ideas into practical software solutions and continuously improving my technical skills through hands-on development.",
    
    // Social / Professional Links
    // Keep URLs empty or null if they do not exist.
    // If gitHubUrl is empty or null, the UI shows "GitHub - coming soon" in a disabled state.
    gitHubUrl: "https://github.com/Adithyaasok",
    resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`, // Expected path in the public folder
  },
  
  // Clean editorial details for education
  education: [
    {
      institution: "Muthoot Institute of Technology and Science",
      degree: "Master of Computer Applications (MCA)",
      duration: "2025 – 2027",
      score: "CGPA: 9.11",
      location: "Ernakulam, Kerala",
      isPrimary: true,
      description: "Pursuing postgraduate studies with a strong academic record, focus on software engineering, database design, and emerging technologies."
    },
    {
      institution: "Naipunnya School of Management",
      degree: "Bachelor of Computer Applications (BCA)",
      duration: "2022 – 2025",
      score: "CGPA: 8.18",
      location: "Alappuzha, Kerala",
      isPrimary: true,
      description: "Undergraduate degree under the University of Kerala, building a strong foundation in core computer science subjects, programming, and mathematics."
    },
    {
      institution: "VNSS SN Trusts Central School",
      degree: "Higher Secondary — CBSE",
      duration: "2020 – 2022",
      score: "Percentage: 73%",
      location: "Alappuzha, Kerala",
      isPrimary: false,
      description: "Science stream coursework with computer science foundations."
    },
    {
      institution: "St Joseph Public School, Pattanakad",
      degree: "High School — ICSE",
      duration: "2020",
      score: "Percentage: 90.4%",
      location: "Alappuzha, Kerala",
      isPrimary: false,
      description: "Foundational secondary education with a high academic score."
    }
  ],

  // Skill categorization - simple lists without fake percentage bars
  skills: {
    programming: [
      "Python",
      "Java",
      "C Programming",
      "Object Oriented Programming (OOP)"
    ],
    webDevelopment: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    databases: [
      "MySQL",
      "Database Management Systems (DBMS)"
    ],
    professional: [
      "Communication",
      "Teamwork",
      "Leadership",
      "Time Management",
      "Adaptability",
      "Creativity"
    ]
  },

  // Project definitions with rich detail for Modals
  projects: [
    {
      id: "hostelsync",
      title: "HOSTELSYNC",
      category: "Hostel Management System",
      shortDescription: "A robust desktop-based hostel management system to manage students, rooms, fees, complaints, and leave requests with role-based access.",
      problem: "Hostel administration involves tedious manual record-keeping for room allocations, payments, complaints, and leaves, leading to communication gaps and data redundancy.",
      solution: "A desktop-based management system leveraging a secure MVC architecture. Built with Java Swing and MySQL, it enables administrators, students, and parents to interact seamlessly with role-based access controls.",
      technologies: ["Java Swing", "Java 17", "MySQL", "JDBC", "Maven", "MVC", "DAO", "FlatLaf"],
      isFeatured: true,
      features: [
        "Role-Based Security: Secure login credentials and dashboards tailored for Admins, Students, and Parents.",
        "Room Management: Real-time room vacancy tracking, automatic allocations, and room occupancy reports.",
        "Fee Management: System generated digital receipts, payment history tracking, and pending dues notifications.",
        "Leave & Complaint Tracking: Digital processing of student leaves and an interactive ticketing system for resolving hostel complaints."
      ],
      githubUrl: "https://github.com/Adithyaasok/microproject/tree/main/project-java",
      liveUrl: "", // Live URL is empty because it is a desktop app
      screenshotPlaceholder: "HostelSync Desktop Interface Layout"
    },
    {
      id: "snapshotspy",
      title: "SNAPSHOTSPY",
      category: "AI-Based Home Security System",
      shortDescription: "An AI-powered home security system using face recognition to identify authorized visitors, detect unknown individuals, and send real-time alerts.",
      problem: "Traditional home surveillance systems passively record video feeds but fail to actively recognize occupants, distinguish visitors, or immediately warn of intruder presence.",
      solution: "A proactive security solution integrating python-based facial recognition. The system analyses local video streams in real-time, logs visitors in MySQL, and triggers instant warnings when unrecognized faces are detected.",
      technologies: ["Python", "MySQL", "HTML", "CSS", "JavaScript"],
      isFeatured: false,
      features: [
        "Facial Recognition Engine: Process local webcam feed to recognize faces from an authorized database.",
        "Automated Logging: Logs arrival times, authorization status, and visitor profiles directly into MySQL database.",
        "Instant Alerts: Emits instant alerts upon unauthorized detection to ensure fast security responses.",
        "Web Dashboard: An elegant local dashboard interface displaying visitor logs and enabling authorized roster updates."
      ],
      githubUrl: "", // TODO: Add project repo URL
      liveUrl: "", // Live URL is empty because it runs locally
      screenshotPlaceholder: "SnapshotSpy Dashboard & Security Stream"
    },
    {
      id: "bookvault",
      title: "BOOK VAULT",
      category: "Library Management System",
      shortDescription: "An ASP.NET web application designed to streamline library operations by managing book catalog, user memberships, and issue/return checkouts.",
      problem: "Manual library catalogs are prone to book misplacement, manual errors in calculating return deadlines, and high checkout processing delays.",
      solution: "A database-driven library portal that automates inventory logs, user transaction history, and checkouts. Developed using ASP.NET C# and MySQL.",
      technologies: ["ASP.NET", "C#", "HTML", "CSS", "JavaScript", "MySQL"],
      isFeatured: false,
      features: [
        "Inventory Management: Add, delete, and modify book records with live quantity and checkout status tracking.",
        "Membership Logs: Comprehensive account tracking for student cardholders and issue authorization.",
        "Transaction Workflow: Simple issue/return buttons that auto-calculate check-in deadlines and track delays.",
        "Advanced Catalog Search: Instant lookup function for catalogued books using Title, Author, or ISBN."
      ],
      githubUrl: "", // TODO: Add project repo URL
      liveUrl: "", // Live URL is empty
      screenshotPlaceholder: "Book Vault Portal Interface"
    }
  ],

  // Official verified certifications only
  certifications: [
    {
      title: "Cloud Computing",
      provider: "NPTEL Online Certification",
      year: "2025",
      verificationUrl: `${import.meta.env.BASE_URL}nptel-cloud-computing.pdf`
    },
    {
      title: "BRICS Astronomy Data Science Training Programme",
      provider: "BRICS Astronomy Learning Management System (BALMS)",
      year: "2026",
      verificationUrl: `${import.meta.env.BASE_URL}balms-internship.pdf`
    },
    {
      title: "Python Certification",
      provider: "RISS Technologies",
      year: "2025",
      verificationUrl: `${import.meta.env.BASE_URL}python-certification.pdf`
    },
    {
      title: "E-Business Certification",
      provider: "Naipunnya / University of Kerala",
      year: "2024",
      verificationUrl: "" // TODO: Add certificate URL
    }
  ],

  // NCC and Leadership qualities
  leadership: {
    title: "Leadership & Discipline",
    role: "Active NCC Cadet (2022 – 2025)",
    description: "Successfully completed NCC 'B' and 'C' Certificate examinations under the National Cadet Corps. This rigorous service developed essential, transferable qualities for software engineering teams.",
    qualities: [
      { name: "Discipline", description: "Structured task execution, reliability, and ownership of actions." },
      { name: "Teamwork", description: "Collaborating in high-cohesion teams to accomplish structured operational goals." },
      { name: "Leadership", description: "Guiding and mentoring fellow cadets during training and drills." },
      { name: "Responsibility", description: "Handling assignments with high integrity and accountability." },
      { name: "Adaptability", description: "Quick adjustment to changing environments, challenges, and requirements." }
    ]
  }
};
