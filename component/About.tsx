export default function About() {
  return (
    <section id="about" className="section-padding bg-[#0d1424]">
      <div className="container-custom">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Introduction
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="mt-8 max-w-4xl space-y-5 leading-8 text-gray-400">
          <p>
            I am a Senior Frontend Developer with 7 years of experience in
            developing modern, scalable and responsive web applications using
            React.js.
          </p>

          <p>
            My experience includes developing reusable UI components, managing
            application state using Redux and Context API, integrating REST APIs
            and improving application performance.
          </p>

          <p>
            I am passionate about learning new technologies and continuously
            enhancing my technical expertise. Currently, I am expanding my
            backend development skills by learning
            <span className="font-semibold text-emerald-400">
              {" "}
              Java, Spring Boot, and MySQL
            </span>
            , with the goal of building full-stack applications.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { value: "7+", label: "Years Experience" },
            { value: "10+", label: "Projects Worked On" },
            { value: "React.js", label: "Primary Expertise" },
          ].map((item) => (
            <div
              key={item.label}
              className="gradient-border rounded-xl bg-[#111b30] p-6"
            >
              <h3 className="text-3xl font-bold text-indigo-400">
                {item.value}
              </h3>
              <p className="mt-2 text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
