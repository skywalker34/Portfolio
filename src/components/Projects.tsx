
import ProjectCard from "./ProjectCard";
import { projects } from "../data/ProjectData";

function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-8">

        {/* Section Title */}
        <h2 className="text-3xl font-bold mb-10">
          Projects
        </h2>

        {/* Project Cards */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
