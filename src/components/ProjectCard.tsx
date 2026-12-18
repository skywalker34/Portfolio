
import type { Project } from "../data/ProjectData";

type ProjectCardProps = Project & {
  reverse?: boolean;
};

function ProjectCard({
  title,
  description,
  image,
  technologies,
  responsibilities = [],
  url,
  reverse = false,
}: ProjectCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`block flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } bg-neutral-700 rounded-xl overflow-hidden
      min-h-[450px]
      transition-transform duration-300 ease-in-out
      hover:scale-[1.04]`}
    >
      {/* Project Image */}
      <div className="md:w-3/5 min-h-64">
        {image ? (
          <img
            src={image}
            alt={`${title} preview`}
            className="w-full h-64 md:h-full object-cover"
          />
        ) : (
          <div className="w-full h-64 md:h-full bg-neutral-600 flex items-center justify-center">
            <span className="text-gray-400">No Preview</span>
          </div>
        )}
      </div>

      {/* Project Information */}
      <div className="md:w-1/2 p-6 flex flex-col justify-center">
        <h3 className="text-2xl font-bold mb-6">
          {title}
        </h3>

        <p className="text-gray-300 mb-6 leading-relaxed">
          {description}
        </p>

        {/* Key Contributions */}
        {responsibilities.length > 0 && (
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-3">
              Key Contributions
            </h4>

            <ul className="list-disc list-outside pl-5 space-y-2 text-gray-300">
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="bg-neutral-600 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default ProjectCard;
