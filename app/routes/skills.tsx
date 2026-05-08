import type { Route } from "./+types/skills";
import { Navigation } from "../components/Navigation";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Skills | Senthilnathan" },
    { name: "description", content: "Senthilnathan's technical skills and tools, including Zoho applications." },
  ];
}

const allSkills = [
  "HTML5",
  "CSS3",
  "SASS",
  "JavaScript",
  "Bootstrap",
  "React.js",
  "Firebase",
  "Canva",
  "Figma",
  "Python",
  "Zoho Applications"
];

export default function Skills() {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-20">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              My
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Skills
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
              My technical level across development, design, automation, and Zoho-based solutions.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-4" />
          </div>

          {/* Skills Grid */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-300 dark:border-gray-700 shadow-lg p-12 mb-16 animate-fade-in-up">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {allSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Expertise Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Areas of Expertise
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Web Development",
                  description:
                    "Building responsive and user-centric interfaces with clean layouts and accessible structure.",
                  icon: "🌐",
                },
                {
                  title: "Zoho Solutions",
                  description:
                    "Creating business-focused customizations, scripts, forms, and workflow automations in Zoho Creator.",
                  icon: "🔗",
                },
                {
                  title: "Design Support",
                  description:
                    "Supporting product visuals and interface planning with Figma and Canva.",
                  icon: "🎨",
                },
              ].map((expertise, index) => (
                <div
                  key={index}
                  className="text-center hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="text-5xl mb-4">{expertise.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {expertise.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {expertise.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center animate-fade-in-up animation-delay-450">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              Interested in working together? Let's discuss your project!
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
