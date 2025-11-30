import React from "react";
import RevealScroll from "../RevealScroll";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
    <RevealScroll>
      <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent loading-right">
          Hi , I'm Rawan Abo Ali
        </h1>
        <p className="text-gray-200 text-lg mb-8 max-w-lg mx-auto">
         A dedicated Junior Front-End Developer with strong problem-solving skills and a drive for continuous improvement
        </p>
        <div className="flwx justify-center space-x-4">
          <a
            href="#projects"
            className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,256,0.4)]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-blue-500 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500/10"
          >
            Contact Me
          </a>
        </div>
      </div>
      </RevealScroll>
    </section>
  );
}
