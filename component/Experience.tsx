import { MapPin } from "lucide-react";

const experiences = [
  {
    company: "Relevantz Technology Services",
    location: "Chennai, India",
    role: "Senior Software Engineer",
    duration: "Jun 2024 - Nov 2026",
    responsibilities: [
      "Owned frontend feature development end to end, from requirement analysis through implementation, API integration, debugging, testing, and delivery",
      "Built and maintained reusable, scalable UI components using React.js and TypeScript, following consistent design and coding standards.",
      "Designed application state management with React Context API, keeping state maintainable across features.",
      "Reviewed frontend code and gave technical feedback that improved code quality, consistency, and maintainability.",
      "Optimized React.js performance by reducing unnecessary component re-renders.",
      "Implemented lazy loading and code splitting to improve application load time and user experience.",
      "Integrated REST APIs into React.js applications, handling data loading, validation, and error states, and collaborated with backend developers to troubleshoot API issues and deliver minor endpoint enhancements",
    ],
    technologies:
      "React.js, JavaScript, TypeScript, Redux, HTML5, CSS3, Bootstrap, Material UI, AgGrid, Jest, Tailwind css, GraphQL, RestFul API, Git, Postman",
  },
  {
    company: "Doodleblue Innovations",
    location: "Chennai, India",
    role: "Software Engineer",
    duration: "Jun 2022 - Mar 2024",
    responsibilities: [
      "Developed web and mobile applications using React.js and React Native.",
      "Implemented application state management using Redux/React-Redux.",
      "Built reusable and responsive UI components across multiple projects.",
    ],
    technologies:
      "React.js, React Native, JavaScript, TypeScript, Redux, HTML, CSS, Bootstrap, Git, Postman, Restful API",
  },
  {
    company: "Dart Innovations",
    location: "Chennai, India",
    role: "Software Engineer",
    duration: "Feb 2019 - May 2022",
    responsibilities: [
      "Developed and maintained web applications using React.js, JavaScript, HTML5, CSS3, and Bootstrap.",
      "Built reusable and responsive UI components based on application requirements.",
      "Debugged and resolved UI and functional issues to maintain application stability.",
    ],
    technologies:
      "React.js, React Native, JavaScript, TypeScript, Redux, HTML, CSS, Bootstrap, Git, Postman, Restful API",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-[#0d1424]">
      <div className="container-custom">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          My Journey
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl">
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="mt-12 space-y-8">
          {experiences.map((experience) => (
            <div
              key={experience.company}
              className="gradient-border rounded-xl bg-[#111b30] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-2xl font-bold">{experience.company}</h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                    <MapPin size={15} className="text-indigo-400" />
                    {experience.location}
                  </p>
                </div>
                <div>
                  <span className="mt-5 leading-7 text-gray-400">
                    {experience.duration}
                  </span>
                </div>
              </div>

              <span className="rounded-full bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
                {experience.role}
              </span>
              <ul className="mt-5 list-inside list-disc space-y-2 text-gray-400">
                {experience.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm text-gray-300">
                  <span className="font-semibold text-indigo-400">
                    Technologies:
                  </span>{" "}
                  {experience.technologies}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
