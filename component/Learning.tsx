const learningTopics: string[] = [
  "Core Java",
  "Object-Oriented Programming",
  "Java Collections",
  "Exception Handling",
  "Spring Boot",
  "RESTful API Development",
  "Spring Data JPA",
  "Hibernate",
  "Spring Security",
  "JWT Authentication",
  "MySQL",
  "CRUD Operations",
];

export default function Learning() {
  return (
    <section id="learning" className="section-padding bg-[#0d1424]">
      <div className="container-custom">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Learning & Development
        </p>

        <h2 className="mb-10 text-3xl font-bold text-white md:text-4xl">
          Expanding into Full-Stack Development
        </h2>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold text-white md:text-2xl">
              Java Backend Development
            </h3>

            <span className="rounded-full border border-green-400/30 bg-green-400/10 px-4 py-1.5 text-sm font-medium text-green-400">
              Currently Learning
            </span>
          </div>

          <p className="mb-6 max-w-2xl leading-7 text-gray-400">
            Expanding my expertise beyond frontend development by learning Java,
            Spring Boot, and MySQL. Focusing on backend application development,
            RESTful API design, database integration, and building scalable
            full-stack applications.
          </p>

          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
            Learning Topics
          </h4>

          <div className="flex flex-wrap gap-3">
            {learningTopics.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-300 transition hover:border-indigo-400/50 hover:bg-indigo-400/20"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
