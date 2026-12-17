function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-3xl font-bold mb-10">
          Work Experience
        </h2>

        {/* Experience Card */}
        <div className="bg-neutral-700 rounded-xl p-8">

          {/* Job Header */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold">
              Software Developer
            </h3>

            <p className="text-lg text-gray-300">
              TradeBeyond
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Aug 2021 – Apr 2023
            </p>
          </div>

          {/* Responsibilities */}
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            <li>
              Developed responsive web applications using Angular and REST API integration.
            </li>
            <li>
              Collaborated with back-end developers and UI/UX designers to deliver production features.
            </li>
            <li>
              Maintained source code using Git.
            </li>
            <li>
              Participated in Agile Scrum development cycles, including sprint planning and code reviews.
            </li>
            <li>
              Applied object-oriented design principles and design patterns to improve code maintainability and readability.
            </li>
          </ul>

        </div>

      </div>
    </section>
  );
}

export default Experience;