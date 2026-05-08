import type { Route } from "./+types/about";
import { Navigation } from "../components/Navigation";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About | Senthilnathan" },
    {
      name: "description",
      content:
        "About Senthilnathan, a Software Developer from Theni with experience in Zoho Creator, UI development, and workflow automation.",
    },
  ];
}

export default function About() {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-20">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-0 w-96 h-96 bg-purple-200 dark:bg-purple-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              About
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                 Me
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
              My Introduction
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Left - Image/Avatar */}
            <div className="md:col-span-1 flex justify-center animate-fade-in-up animation-delay-150">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl animate-pulse-subtle transform hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-2 bg-gray-900 dark:bg-gray-800 rounded-2xl overflow-hidden">
                  <img src="/senthilnathan-img.jpg" alt="Senthilnathan" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Right - Bio */}
            <div className="md:col-span-2 animate-fade-in-up animation-delay-300">
              <div className="space-y-6">
                <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                  Hello, I’m Senthilnathan from Theni, proudly rooted in a family of traditional weavers.
                  I am an alumnus of the Freshworks STS Software Academy and currently working as a Software Developer at IITM CDOT Samgnya Technologies Foundation.
                </p>

                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  I focus on building clean, responsive, and user-centric interfaces, and I bring strong hands-on experience with Zoho applications,
                  particularly Zoho Creator. My work includes designing forms, automating workflows, implementing scripts, and delivering technical customizations
                  that streamline and enhance business processes.
                </p>

                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  I care about practical software that is easy to use and dependable in the real world.
                </p>

                <div className="pt-4">
                  <p className="font-semibold text-gray-900 dark:text-white mb-3">
                    What I value:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-600 dark:text-gray-400">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3" />
                      Clean and responsive interfaces
                    </li>
                    <li className="flex items-center text-gray-600 dark:text-gray-400">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3" />
                      User-centric product thinking
                    </li>
                    <li className="flex items-center text-gray-600 dark:text-gray-400">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3" />
                      Workflow automation
                    </li>
                    <li className="flex items-center text-gray-600 dark:text-gray-400">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3" />
                      Continuous improvement
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-16 animate-fade-in-up animation-delay-450">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10">
              Qualification
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
              My Personal Journey
            </p>

            <div className="space-y-8">
              {[
                {
                  year: "2010 - 2024",
                  title: "Student",
                  company: "GHSS, Theni",
                  description:
                    "Completed school education in Theni while building the foundation for a career in technology.",
                },
                {
                  year: "2024 - 2025",
                  title: "Web Developer Trainee",
                  company: "Freshworks STS Software Academy, Chennai",
                  description:
                    "Learned industry practices, frontend development, and application building in a professional academy environment.",
                },
                {
                  year: "2025 - Present",
                  title: "Software Developer",
                  company: "IITM CDOT Samgnya Technologies Foundation, Chennai",
                  description:
                    "Working on user-centric interfaces, Zoho Creator customizations, scripts, workflows, and technical enhancements.",
                },
                {
                  year: "2025 - Present",
                  title: "BCA Student",
                  company: "University of Madras, Chennai",
                  description:
                    "Currently pursuing a Bachelor of Computer Applications degree.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-6 animate-fade-in-up animation-delay-150"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-32 flex-shrink-0">
                    <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {item.year}
                    </p>
                  </div>
                  <div className="pb-8 border-l-2 border-gradient-to-b from-blue-600 to-purple-600 pl-8">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                      {item.company}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
