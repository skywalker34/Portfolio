import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Advanced Diploma in Game Programming",
    school: "Humber Polytechnic",
    period: "Sep 2023 – May 2026",
    description: "Graduated with Honours",
  },
  {
    degree: "B.S. in Electrical Engineering",
    school: "National Cheng Kung University",
    period: "Sep 2018 – Jun 2023",
    description: "Coursework included Calculus, Linear Algebra, Physics, Electromagnetism, and Engineering Mathematics",
  },
];

function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-3xl font-bold mb-10">
          Education
        </h2>

        <div className="flex flex-col gap-6">
          {education.map((item) => (
            <div
              key={item.school}
              className="bg-neutral-700 rounded-xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-neutral-600 p-3 rounded-lg">
                  <GraduationCap size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold">
                    {item.degree}
                  </h3>

                  <p className="text-gray-300 mt-1">
                    {item.school}
                  </p>

                  <p className="text-sm text-gray-400 mt-1">
                    {item.period}
                  </p>

                  {item.description && (
                    <p className="text-grey-400 mt-3">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;
