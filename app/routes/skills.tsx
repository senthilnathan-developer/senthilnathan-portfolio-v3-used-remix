import type { Route } from "./+types/skills";
import { Navigation } from "../components/Navigation";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Skills | Senthilnathan" },
    { name: "description", content: "Senthilnathan's technical skills and tools, including Zoho applications." },
  ];
}

const skillCategories = [
  {
    category: "Frontend",
    icon: "⚛️",
    skills: [
      { name: "HTML5", level: 96 },
      { name: "CSS3", level: 95 },
      { name: "SASS", level: 90 },
      { name: "JavaScript", level: 93 },
      { name: "Bootstrap", level: 91 },
    ],
  },
  {
    category: "Frameworks & UI",
    icon: "🔧",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Firebase", level: 88 },
      { name: "Figma", level: 90 },
      { name: "Canva", level: 89 },
      { name: "Responsive Design", level: 94 },
    ],
  },
  {
    category: "Automation & Scripting",
    icon: "🛠️",
    skills: [
      { name: "Python", level: 88 },
      { name: "Zoho Applications", level: 97 },
      { name: "Zoho Creator", level: 98 },
      { name: "Workflow Automation", level: 95 },
      { name: "Form Design", level: 94 },
    ],
  },
  {
    category: "Professional Strengths",
    icon: "🎯",
    skills: [
      { name: "Problem Solving", level: 95 },
      { name: "Attention to Detail", level: 94 },
      { name: "Collaboration", level: 90 },
      { name: "Communication", level: 89 },
      { name: "Dedication", level: 96 },
    ],
  },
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
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((skillCategory, index) => (
              <div
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="flex items-center mb-8">
                    <div className="text-4xl mr-4">{skillCategory.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {skillCategory.category}
                    </h3>
                  </div>

                  <div className="space-y-6">
                    {skillCategory.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-900 dark:text-white font-semibold">
                            {skill.name}
                          </span>
                          <span className="text-blue-600 dark:text-blue-400 font-bold">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000 ease-out animate-skill-bar"
                            style={{
                              width: `${skill.level}%`,
                              animation: `skill-bar 1.5s ease-out forwards`,
                              animationDelay: `${skillIndex * 100}ms`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Expertise Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 animate-fade-in-up animation-delay-300">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Areas of Expertise
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "UI Development",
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
