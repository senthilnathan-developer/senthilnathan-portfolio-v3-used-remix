import type { Route } from "./+types/home";
import { Link } from "react-router";
import { Navigation } from "../components/Navigation";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Senthilnathan | Full Stack Developer" },
    {
      name: "description",
      content:
        "Welcome to my portfolio. I build beautiful and functional web applications.",
    },
  ];
}

export default function Home() {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 dark:bg-purple-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-200 dark:bg-pink-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="animate-fade-in-up">
                <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg mb-2">
                  Hey , I am
                </p>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Senthilnathan E
                  </span>
                  <br />
                  <span className="text-gray-700 dark:text-gray-300">
                    Software Developer
                  </span>
                </h1>
              </div>

              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed animate-fade-in-up animation-delay-150">
                I craft beautiful, responsive, and high-performance web applications
                using modern technologies. Let me turn your ideas into reality.
              </p>

              <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-300">
                <Link
                  to="/projects"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  View My Work
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-3 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300"
                >
                  Get In Touch
                </Link>
              </div>

             
            </div>

            {/* Right Side - Visual */}
            <div className="hidden md:block relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl animate-float transform hover:scale-105 transition-transform duration-300">
                <div className="absolute inset-1 bg-gray-900 dark:bg-gray-800 rounded-2xl overflow-hidden">
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="text-6xl">💻</div>
                      <p className="text-white font-bold text-2xl">
                        Code & Create
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-blue-600 dark:text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
