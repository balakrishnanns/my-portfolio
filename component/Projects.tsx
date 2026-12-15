
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Heavy Truck",
    category: "Ecommerce Platform",
    description:
      "An application supporting heavy-duty truck inventory, recycling and warranty-related workflows.",
    technologies: ["React Js", "JavaScript", "TypeScript", "Redux", "Material UI", "Express.js", "RESTful API", "Git", "Postman"],
  },
  {
    title: "Apixio TrueCostConnect",
    category: "Healthcare",
    description:
      "Healthcare Claims Management Platform for managing claims processing and workflows between hospitals.",
    technologies: ["React Js", "JavaScript", "TypeScript", "Context API", "Jest", "AG Grid", "Git", "Postman"],
  },
  {
    title: "Asian Paints Garage",
    // category: "Healthcare",
    description:
      "contractor and dealer applications within the Asian Paints Garage ecosystem",
    technologies: ["React Js", "React Native", "JavaScript", "TypeScript", "Context API", "HTML", "CSS"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          My Work
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group gradient-border rounded-xl bg-[#111b30] p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-400/60"
            >
              <span className="text-sm font-medium text-indigo-400">
                {project.category}
              </span>

              <h3 className="mt-4 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-4 min-h-20 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-white/5 px-3 py-2 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex gap-5 border-t border-white/10 pt-5">
                <a
                  href="#contact"
                  className="flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300"
                >
                  <ExternalLink size={16} />
                  Project Details
                </a>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
