import {
    Code,
    BrainCircuit,
    Layers,
    Workflow,
} from "lucide-react";

const skillCategories = [
    {
        title: "Programming Languages",
        icon: Code,
        skills: ["C++", "C#", "TypeScript", "JavaScript"],
    },
    {
        title: "Software Development",
        icon: BrainCircuit,
        skills: [
            "Data Structures",
            "Algorithms",
            "Object-Oriented Programming",
            "Design Patterns",
            "Code Review",
        ],
    },
    {
        title: "Frameworks & Engines",
        icon: Layers,
        skills: ["Angular", "React", "Tailwind CSS", "Unreal Engine", "Unity", "SDL", "OpenGL"],
    },
    {
        title: "Tools & Workflow",
        icon: Workflow,
        skills: [
            "GitHub",
            "GitLab",
            "Jira",
            "Scrum",
            "Claude Code",
            "ChatGPT",
            "Microsoft 365",
        ],
    },
];

function Skills() {
    return (
        <section id="skills" className="py-20">
            <div className="max-w-7xl mx-auto px-8">

                <h2 className="text-3xl font-bold mb-10">
                    Technical Skills
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skillCategories.map((category) => (
                        <div
                            key={category.title}
                            className="bg-neutral-700 rounded-xl p-6"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <category.icon size={22} />
                                <h3 className="text-xl font-bold">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-neutral-600 px-4 py-2 rounded-lg text-gray-200"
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

export default Skills;
