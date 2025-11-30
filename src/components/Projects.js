import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'

export default function Projects() {
  return (
    <section id="projects" className='min-h-screen flex justify-center items-center py-20'>
<div className='max-w-5xl mx-auto px-4'>
<h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text  text-transparent text-center">{""}Projects</h2>
<div className='grid grid-col-1 md:grid-cols-2 gap-6'>
<div className='p-6 rounded-xl  border border-white hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition'>
    <h3 className='text-xl font-bold mb-2'>E-Commerce</h3>
    <p className='text-gray-400 mb-4'>Building an e-commerce website using React and API</p>
  <div>
  {["React", "CSS","JavaScript", "API"].map((tech, index) => (
    <span 
      key={index}
      className="bg-blue-500 text-blue-100 py-1 px-3 rounded-full text-sm mx-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,224,0.1)] transition-all"
    >
      {tech}
    </span>
  ))}
</div>

<div className='flex justify-between items-center'>
<a href="#" className='text-blue-400  hover:text-blue-300 transition-colors my-4'>{""}View Projects
{""}</a></div>

</div>



<div className='p-6 rounded-xl  border border-white hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition'>
    <h3 className='text-xl font-bold mb-2'>Weather-app</h3>
    <p className='text-gray-400 mb-4'>Building an weather app website using React and Meturial Ui</p>
  <div>
  {["React", "CSS","JavaScript", "Meturial Ui"].map((tech, index) => (
    <span 
      key={index}
      className="bg-blue-500 text-blue-100 py-1 px-3 rounded-full text-sm mx-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,224,0.1)] transition-all"
    >
      {tech}
    </span>
  ))}
</div>

<div className='flex justify-between items-center'>
<a href="#" className='text-blue-400  hover:text-blue-300 transition-colors my-4'>{""}View Projects
{""}</a></div>

</div>
</div>
</div>
    </section>
  )
}
