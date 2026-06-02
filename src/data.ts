/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutInfo, SkillCategory, ExperienceItem, EducationItem, ProjectItem } from "./types";
// @ts-ignore
import profileImg from "../assets/profile.jpeg";
// @ts-ignore
import projectVideo from "../assets/project-video.mp4";
// @ts-ignore
import project4Img from "../assets/project-4.png";
// @ts-ignore
import project1Img from "../assets/WhatsApp Image 2026-06-02 at 4.16.32 PM.jpeg";

export const aboutInfo: AboutInfo = {
  fullName: "Dayanand",
  title: "Video Editor & Digital Operations Specialist",
  tagline: "Professional video editing, graphic design, and digital operations expert.",
  bio: "I am a versatile professional with over a year of experience in video editing, graphic design, and audio production. I specialize in crafting engaging content, managing digital documentation, and handling technical operations seamlessly.",
  longBio: "With a strong foundation in digital media and operations, I bring creativity and technical efficiency to every project. My expertise spans across professional video editing using tools like Premiere Pro and DaVinci Resolve, creating compelling social media graphics, and audio production. Additionally, I have hands-on experience in E-Mitra operations, handling online portals and digital documentation effectively. My diverse skill set, backed by certifications in IT and accounting, allows me to deliver holistic digital solutions.",
  location: "Sri Ganganagar, Rajasthan",
  email: "Royalparjapat03@gmail.com",
  phone: "+91 8875296848",
  instagramUrl: "https://www.instagram.com/the.rp2?igsh=Nm9vZmMxZGE5bmFp",
  whatsappUrl: "https://wa.me/918875296848",
  imageUrl: profileImg,
  stats: [
    {
      label: "Years Experience",
      value: "1",
      suffix: "+",
      description: "In Video Editing & Operations"
    },
    {
      label: "Tools Mastered",
      value: "10",
      suffix: "+",
      description: "Across Editing, Design & Audio"
    },
    {
      label: "Digital Services",
      value: "100",
      suffix: "%",
      description: "Reliable E-Mitra Operations"
    }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    id: "video-editing",
    categoryName: "Video Editing",
    description: "Professional video editing expert, jisme cutting, pacing, aur effects shamil hain.",
    skills: [
      { name: "Adobe Premiere Pro", level: 90, yearsOfExp: 1 },
      { name: "DaVinci Resolve", level: 85, yearsOfExp: 1 },
      { name: "Filmora", level: 95, yearsOfExp: 1 },
      { name: "CapCut", level: 95, yearsOfExp: 1 },
      { name: "VN", level: 90, yearsOfExp: 1 }
    ]
  },
  {
    id: "graphic-design",
    categoryName: "Graphic & Poster Design",
    description: "Social media creatives, banners, aur custom posters banane me maharat.",
    skills: [
      { name: "Canva", level: 95, yearsOfExp: 1 },
      { name: "Graphic Design Tools", level: 85, yearsOfExp: 1 }
    ]
  },
  {
    id: "audio-production",
    categoryName: "Audio & Music Production",
    description: "Music mixing, beat making aur audio cleanup ka sahi knowledge.",
    skills: [
      { name: "FL Studio", level: 85, yearsOfExp: 1 },
      { name: "BandLab", level: 90, yearsOfExp: 1 }
    ]
  },
  {
    id: "operations",
    categoryName: "E-Mitra & Operations",
    description: "Online portals, digital documentation, aur technical support handling ka practical experience.",
    skills: [
      { name: "Online Portals", level: 95, yearsOfExp: 1 },
      { name: "Digital Documentation", level: 90, yearsOfExp: 1 },
      { name: "Technical Support", level: 85, yearsOfExp: 1 },
      { name: "Tally Prime & Busy (with GST)", level: 80, yearsOfExp: 1 },
      { name: "Drone Piloting (DGCA Certified)", level: 85, yearsOfExp: 1 }
    ]
  }
];

export const experienceList: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Video Editor & Designer",
    company: "Freelance / Self-Employed",
    companyUrl: "#",
    location: "Rajasthan, India",
    duration: "2023 - Present",
    isCurrent: true,
    description: [
      "Expertise in professional video editing including cutting, pacing, and visual effects using Premiere Pro and DaVinci Resolve.",
      "Designed engaging social media creatives, custom posters, and banners using Canva.",
      "Produced music mixing, beat making, and conducted audio cleanup in FL Studio and BandLab."
    ],
    technologies: ["Premiere Pro", "DaVinci Resolve", "Filmora", "CapCut", "Canva", "FL Studio"]
  },
  {
    id: "exp-2",
    role: "E-Mitra Operator",
    company: "E-Mitra Services",
    companyUrl: "#",
    location: "Rajasthan, India",
    duration: "2024 - Present",
    isCurrent: true,
    description: [
      "Handled online portals, digital documentation, and various E-Mitra services for a year.",
      "Managed technical support tasks and ensured smooth processing of digital applications."
    ],
    technologies: ["Online Portals", "Digital Documentation", "Technical Support"]
  },
  {
    id: "exp-3",
    role: "Accountant",
    company: "Freelance / Private Clients",
    companyUrl: "#",
    location: "Rajasthan, India",
    duration: "2023 - 2024",
    isCurrent: false,
    description: [
      "Managed business and financial accounting, ensuring accurate record-keeping and compliance.",
      "Handled GST, TDS, TCS, Payroll, and inventory management using Tally Prime and Busy 21."
    ],
    technologies: ["Tally Prime", "Busy 21", "GST / Taxation", "Financial Accounting"]
  }
];

export const educationList: EducationItem[] = [
  {
    id: "edu-1",
    degree: "Course Accounting in Tally Prime and Busy With GST",
    institution: "ML Campus",
    institutionUrl: "#",
    location: "Sri Ganganagar, Rajasthan",
    duration: "Oct 2023 - Apr 2024",
    grade: "Overall Grade: A (82.5%)",
    relevantCoursework: [
      "Fundamental of Computer",
      "MS Office (Word, Excel, PowerPoint)",
      "Business & Financial Accounting",
      "Tally Prime & Busy 21",
      "GST, TDS, TCS, Payroll",
      "Inventory Management"
    ],
    achievements: [
      "Completed all modules successfully with 'A' grades in specialized subjects."
    ]
  },
  {
    id: "edu-2",
    degree: "Rajasthan State Certificate in Information Technology",
    institution: "Vardhman Mahaveer Open University, Kota",
    institutionUrl: "https://www.vmou.ac.in/",
    location: "Kota, Rajasthan",
    duration: "Jan 2023",
    grade: "Pass (54%)",
    relevantCoursework: [
      "Information Technology Essentials",
      "Basic Computer Applications"
    ],
    achievements: [
      "State-recognized RS-CIT certification."
    ]
  },
  {
    id: "edu-3",
    degree: "Certified Remote Pilot (Drone Pilot Training)",
    institution: "Skyline Drone Academy (DGCA Approved)",
    institutionUrl: "#",
    location: "India",
    duration: "Issued: Mar 2026",
    grade: "Certified",
    relevantCoursework: [
      "Unmanned Aircraft Systems (UAS)",
      "Drone Safety and Regulations"
    ],
    achievements: [
      "DGCA Approved Remote Pilot Certificate"
    ]
  },
  {
    id: "edu-4",
    degree: "Senior Secondary Examination (12th Grade)",
    institution: "Govt Sr Sec Sch, Lalgarh Jattan",
    institutionUrl: "#",
    location: "Sri Ganganagar, Rajasthan",
    duration: "2024",
    grade: "First Division (67.20%)",
    relevantCoursework: [
      "Agriculture",
      "Agri. Chemistry",
      "Agri. Biology",
      "Plumber"
    ],
    achievements: [
      "Passed with First Division"
    ]
  },
  {
    id: "edu-5",
    degree: "Secondary Examination (10th Grade)",
    institution: "Govt Sr Sec Sch, Lalgarh Jattan",
    institutionUrl: "#",
    location: "Sri Ganganagar, Rajasthan",
    duration: "2022",
    grade: "First Division (60.17%)",
    relevantCoursework: [
      "Hindi",
      "English",
      "Science",
      "Social Science",
      "Mathematics"
    ],
    achievements: [
      "Passed with First Division"
    ]
  },
  {
    id: "edu-6",
    degree: "National Service Scheme (NSS)",
    institution: "Govt. Sr. Sec. School, Lalgarh Jattan",
    institutionUrl: "#",
    location: "Sri Ganganagar",
    duration: "2022 - 2024",
    grade: "Completed",
    relevantCoursework: [
      "Community Service",
      "Special Camps"
    ],
    achievements: [
      "Participated in special camps for 120/240 hours."
    ]
  }
];

export const projectList: ProjectItem[] = [
  {
    id: "proj-1",
    title: "RD Manufacturing Company",
    description: "Registered MSME enterprise under Udyam Registration.",
    details: "Established a manufacturing unit in Lalgarh Jattan, Sri Ganganagar, focusing on the manufacturing of soap, detergents, cleaning and polishing preparations, and similar washing agents.",
    category: "Business Enterprise",
    image: project1Img,
    technologies: ["Manufacturing", "Business Operations", "Management"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: "proj-2",
    title: "Video Editing Portfolio",
    description: "A collection of professional video edits with advanced cutting, pacing, and effects.",
    details: "Showcasing expertise across various platforms utilizing Adobe Premiere Pro, DaVinci Resolve, and mobile apps like CapCut and VN for dynamic content creation.",
    category: "Media Production",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf6d44d?q=80&w=600&auto=format&fit=crop",
    video: projectVideo,
    technologies: ["Premiere Pro", "DaVinci Resolve", "CapCut", "Filmora"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: "proj-3",
    title: "Ghriitam",
    description: "Traditional Desi Bilona Ghee Brand",
    details: "A premium ghee brand focused on traditional bilona methods, supporting farmers, and delivering purity. Features a comprehensive growth strategy, 3 SKUs, and strong nutritional value.",
    category: "Brand Development",
    image: project4Img,
    technologies: ["Branding", "Operations", "Digital Growth"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true
  }
];
