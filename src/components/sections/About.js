import React from "react";

export default function About() {
    const frontendSkills =["HTML","CSS","BootStrap","React","JavaScript","Tailwind CSS"]
  return (
    <section
      id="about"
      className="min=h-screen flex items-center justify-center py-20"
    >
      <div className="max-w-3xl mx-auto px-x">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text  text-transparent text-center">
          About Me
        </h2>

        <div className="glass rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6" >
             I'm a passionate front-End developer and have experience using React
          to build interactive and dynamic applications. While learning front
          end, I worked on my own projects where I focused on improving the user
          experience and designing attractive and user-friendly interfaces. I
          enjoy learning new technologies such as HTML, CSS, JavaScript, and
          react, and I love working on developing my web design skills. Although
          I have not gained direct practical experience yet, I am ready to learn
          and develop myself continuously, and I am looking for opportunities
          that will enable me to apply my knowledge in real projects</p>

          <div className="grid grid-cols-1  gap-6 cursor-pointer">
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
<h3 className="text-xl font-bold mb-4">Frontend</h3>
<div className="flex flex-wrap gap-2">
  {frontendSkills.map((tech, index) => (
    <span 
      key={index}
      className="bg-blue-500 text-white py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:text-blue-500 hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition"
    >
      {tech}
    </span>
  ))}
</div>

            </div>
          </div>
        </div>




<div className="grid grid-cols-1  gap-10 mt-8">
<div className="p-6 rounded-xl border-white/10 hover:-translate-y-1 transition-all">
<h3 className="text-xl font-bold mb-4">Education</h3>
<ul className="list-disc list-inside text-gray-200 space-y-2">
    <li><strong>
       Bachelor's degree in Information and Communication Technology Engineering
    </strong>-Tartous Univercity [2018-2023]</li>
    <li>Information Technology Specialist [2021-2023]</li>
</ul>
</div>
</div>
      </div>
    </section>
  );
}
