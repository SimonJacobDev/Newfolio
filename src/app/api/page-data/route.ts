import { NextResponse } from "next/server";

const experienceData = [
     {
    icon: "/images/icon/tailwind-icon.svg",
    role: "Webmaster – SSIT",
    location: "Chennai, India",
    startYear: "Nov 2023",
    endYear: "Present",
    bulletPoints: [
      "Webmaster responsible for maintaining and updating the IEEE CS SIT chapter website",
      "Designed event posters, created Google Forms, and managed online registrations for technical events",
      "Supported backend coordination for workshops and webinars conducted in online and offline modes"
    ]
  },
  {
    icon: "/images/icon/asana-icon.svg",
    role: "AutoIntelli Systems Pvt Ltd",
    location: "Chennai, India",
    startYear: "Jan 2025",
    endYear: "Jan 2025",
    bulletPoints: [
      "Web Development Intern working on full-stack MERN applications with complete CRUD functionality",
      "Built and tested RESTful APIs using Node.js, Express.js, and Postman for reliable client–server communication",
      "Implemented responsive UI using React.js and Tailwind CSS to improve usability and performance"
    ]
  },
  {
    icon: "/images/icon/asana-icon.svg",
    role: "Allsec Technologies Pvt Ltd",
    location: "Chennai, India",
    startYear: "Jun 2024",
    endYear: "Jun 2024",
    bulletPoints: [
      "Web Development Intern responsible for building a full-stack food ordering web application",
      "Implemented user authentication, cart management, and order processing using React and MongoDB",
      "Optimized database queries and improved overall application performance"
    ]
  },
 
];

const educationData = [
  {
    date: "2022 – 2026",
    title: "Bachelor of Engineering in Computer Science and Engineering",
    subtitle: "Sri Sairam Institute of Technology, Chennai — CGPA: 8.35/10"
  },
  {
    date: "2021 – 2022",
    title: "Higher Secondary School",
    subtitle: "Velankanni Matriculation Higher Secondary School, Chennai — 93.5%"
  },
  {
    date: "2019 – 2020",
    title: "Secondary School",
    subtitle: "Velankanni Matriculation Higher Secondary School, Chennai — 90.6%"
  }
];

const projectOverview = {
  caseStudies: [
    { name: "Deepfake Detection System", url: "#" },
    { name: "Road Damage Detection and Alert System", url: "#" }
  ],
  sideProjects: [
    { name: "Deepfake Detection System", url: "#" },
    // { name: "Dark Web Threat Intelligence Dashboard", comingSoon: true },
    // { name: "MERN Stack Food Ordering Application", comingSoon: false }
  ]
};

export const GET = async () => {
  return NextResponse.json({
    experienceData,
    educationData,
    projectOverview
  });
};
