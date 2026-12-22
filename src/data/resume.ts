/**
 * Text that appears only on the resume. Jobs and education come from
 * experience.ts, so you update dates and roles in one place.
 */
export const resume = {
  title: "Full-Stack Developer, React.js and Next.js",
  phone: "+977 9810088449",
  summary:
    "BCA graduate and full-stack developer, strongest in React. Interned at Quintpros Technology, building e-commerce features and REST APIs with React and Django. Completed 1,300+ hours of full-stack training at Microverse, where I also mentored and reviewed code for junior developers. 15+ projects built alone and in remote teams. Looking for a React or full-stack role.",
  skills: [
    { label: "Frontend", items: "JavaScript, TypeScript, React.js, Next.js, Redux, Tailwind CSS, HTML5, CSS3" },
    { label: "Backend", items: "Node.js, Express.js, Python, Django, FastAPI, Ruby on Rails, REST APIs" },
    { label: "Databases", items: "PostgreSQL, MySQL, MongoDB" },
    { label: "Tools", items: "Git, GitHub, Postman, Figma, VS Code, Vercel, Netlify" },
    { label: "Practices", items: "Responsive design, code review, remote pair programming, agile stand-ups" },
  ],
  projects: [
    {
      title: "Student Performance Analysis System",
      stack: "React.js, Python, FastAPI, PostgreSQL",
      points: [
        "Built the database, sign-in, REST APIs and the admin, teacher and student screens with one teammate.",
        "The system tracks marks, attendance and GPA, and predicts which students are at risk of failing.",
      ],
      link: "https://github.com/itsayudh/Student-Performance-Analysis-System",
    },
    {
      title: "Doctor Appointment System",
      stack: "React.js, Node.js, Express.js, MongoDB",
      points: [
        "Built the front end and API alone: patients browse doctors by speciality and book a time slot.",
        "The server rejects slots that are already taken and gives patients, doctors and admins separate sign-in.",
      ],
      link: "https://github.com/roshan-bajgain/Doctor_Appoinment_System_Front-end",
    },
    {
      title: "Motorcycle Booking",
      stack: "React.js, Redux, Ruby on Rails",
      points: ["Built the reservations API and parts of the interface in a team of four, for a site where users reserve test drives."],
      link: "https://bikehub.vercel.app",
    },
    {
      title: "Space Travelers' Hub",
      stack: "React.js, Redux",
      points: ["Single-page app on the SpaceX API where users reserve rockets and join missions, with a profile page of their choices."],
      link: "https://github.com/roshan-bajgain/space-travelers",
    },
  ],
};
