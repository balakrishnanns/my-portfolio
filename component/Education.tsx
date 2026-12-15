export default function Education() {
  return (
    <section id="education" className="section-padding bg-[#0d1424]">
      <div className="container-custom">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Academic Background
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl">
          Education
          {/* & <span className="gradient-text">Learning</span> */}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="gradient-border rounded-xl bg-[#111b30] p-7">
            <h3 className="text-xl font-bold">Bachelor of Engineering</h3>
            <p className="mt-3 text-indigo-400">
              Electronics and Instrumentation Engineering
            </p>
            <p className="mt-3 text-gray-400">
              JJ College of Engineering and Technology.
            </p>
          </div>

          {/* <div className="gradient-border rounded-xl bg-[#111b30] p-7">
            <h3 className="text-xl font-bold">Current Technical Learning</h3>
            <p className="mt-3 text-indigo-400">Java Full Stack Development</p>
            <p className="mt-3 text-gray-400">
              Java, Spring Boot, MySQL and REST API development.
            </p>
          </div> */}
        </div>
      </div>
    </section>
  );
}
