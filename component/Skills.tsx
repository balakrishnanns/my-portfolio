const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    title: "State Management & Testing",
    skills: ["Redux Toolkit", "Context API", "Jest"],
  },
  {
    title: "API & Development",
    skills: ["RESTful API", "GraphQL", "Axios", "Git", "Postman"],
  },
  {
    title: "Learning Backend Development",
    skills: [
      "Core Java",
      "Oops",
      "Collections",
      "Spring Boot",
      "Microservice",
      "MySQL",
      "Docker",
      "GitHub Actions",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          My Expertise
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl">
          Technical <span className="gradient-text">Skills</span>
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="gradient-border rounded-xl bg-[#111b30] p-7"
            >
              <h3 className="mb-6 text-xl font-semibold">{group.title}</h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
