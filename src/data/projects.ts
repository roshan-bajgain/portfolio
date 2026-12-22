import type { StaticImageData } from "next/image";
import doctorList from "@/assets/projects/doctor-appointment-list.webp";
import shopProducts from "@/assets/projects/ecommerce-products.webp";
import spasAnalytics from "@/assets/projects/spas-admin-analytics.webp";
import spasStudents from "@/assets/projects/spas-admin-students.webp";
import spasPerformance from "@/assets/projects/spas-student-performance.webp";
import type { SkillName } from "./skills";

export type Project = {
  slug: string;
  title: string;
  /** Used next to skills, for example "Used in SPAS". */
  shortName: string;
  description: string;
  features: string[];
  /** What you personally did. Useful for team projects. */
  role?: string;
  /** Names that match data/skills.ts also appear there as "Used in". */
  stack: (SkillName | (string & {}))[];
  /** One image, or several to get a switcher under the picture. */
  images: { src: StaticImageData; label: string; alt: string }[];
  /** Leave out until you have a real address. The button hides itself. */
  liveUrl?: string;
  repos: { label: string; url: string }[];
};

/** Large showcase. Copy a block to add another project. */
export const projects: Project[] = [
  {
    slug: "spas",
    title: "Student Performance Analysis System",
    shortName: "SPAS",
    description:
      "A student performance monitoring application with separate Admin, Teacher and Student portals, academic analytics, and predictions that flag students who may need help.",
    features: [
      "Three portals, each with its own routes and permissions",
      "Marks, attendance and GPA analytics with charts",
      "Performance prediction with a risk level per student",
    ],
    role: "Built with Ayudh Pantha. I worked on the database, sign-in, the student, teacher and admin APIs, and the portal screens and forms.",
    stack: ["React.js", "Python", "FastAPI", "PostgreSQL", "REST APIs", "Material UI", "XGBoost"],
    images: [
      { src: spasAnalytics, label: "Admin analytics", alt: "SPAS admin analytics page with totals and a bar chart of average GPA by department" },
      { src: spasPerformance, label: "Student performance", alt: "SPAS student page with GPA, risk level, subject comparison and a predicted grade" },
      { src: spasStudents, label: "Student records", alt: "SPAS admin table of students with search, status and edit actions" },
    ],
    repos: [{ label: "Code", url: "https://github.com/itsayudh/Student-Performance-Analysis-System" }],
  },
  {
    slug: "doctor-appointment",
    title: "Doctor Appointment System",
    shortName: "Doctor Appointment",
    description:
      "Patients find a doctor by speciality and book a time slot. Doctors review each request and accept or reject it.",
    features: [
      "Slot booking that refuses a time someone already took",
      "Separate token sign-in for patients, doctors and admins",
      "Admin tools to add doctors and change availability",
    ],
    stack: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    images: [
      { src: doctorList, label: "Find a doctor", alt: "Doctor Appointment System page listing available doctors with speciality filters" },
    ],
    // The demo opens, but its database is not answering, so no doctors load.
    // Fix the database connection, then remove the slashes below to show the button.
    // liveUrl: "https://doctor-appoinment-system-front-end.vercel.app/",
    repos: [
      { label: "Front-end code", url: "https://github.com/roshan-bajgain/Doctor_Appoinment_System_Front-end" },
      { label: "Back-end code", url: "https://github.com/roshan-bajgain/Doctor_Appoinment_System_Back-end" },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce Application",
    shortName: "E-commerce",
    description:
      "A phone shop where customers sign in, browse the product listing and manage a cart that is still there when they come back.",
    features: [
      "Product listing served by a Rails API",
      "Cart with quantities and live totals in Redux",
      "Registration and session-based sign-in",
    ],
    stack: ["React.js", "Redux", "JavaScript", "Ruby on Rails", "PostgreSQL", "REST APIs"],
    images: [
      { src: shopProducts, label: "Products", alt: "E-commerce application product page showing phones with prices and add to cart buttons" },
    ],
    repos: [
      { label: "Front-end code", url: "https://github.com/roshan-bajgain/apple_app_frontend" },
      { label: "Back-end code", url: "https://github.com/roshan-bajgain/apple_app_backend" },
    ],
  },
];

export type SmallProject = Pick<Project, "slug" | "title" | "shortName" | "description" | "stack"> & { url: string };

/** Compact list under the showcase. */
export const moreProjects: SmallProject[] = [
  {
    slug: "gunaso",
    title: "Gunaso App",
    shortName: "Gunaso App",
    description: "Citizens submit and track complaints, in English or Nepali.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://github.com/roshan-bajgain/gunaso_app",
  },
  {
    slug: "budget",
    title: "Budget App",
    shortName: "Budget App",
    description: "Users sign in and track spending by category.",
    stack: ["Ruby on Rails", "PostgreSQL"],
    url: "https://github.com/roshan-bajgain/budget-app",
  },
  {
    slug: "space-travelers",
    title: "Space Travelers' Hub",
    shortName: "Space Travelers",
    description: "Reserve rockets and join missions, with data from the SpaceX API.",
    stack: ["React.js", "Redux", "REST APIs"],
    url: "https://github.com/roshan-bajgain/space-travelers",
  },
  {
    slug: "motorcycle-booking",
    title: "Motorcycle Booking",
    shortName: "Motorcycle Booking",
    description: "Reserve a motorcycle for a test drive. Built by a team of four.",
    stack: ["React.js", "Redux", "Ruby on Rails"],
    url: "https://github.com/roshan-bajgain/motorcycle-testdrive-frontend",
  },
  {
    slug: "conference",
    title: "Conference App",
    shortName: "Conference App",
    description: "A responsive event site for desktop and mobile.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    url: "https://github.com/roshan-bajgain/Conference-App",
  },
];
