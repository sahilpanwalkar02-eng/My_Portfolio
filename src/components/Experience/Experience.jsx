import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaGoogle
} from "react-icons/fa"

import { SiTailwindcss, SiPython } from "react-icons/si"


const Experience = () => {
  return (
    <div id='Experience' className='p-10 md:p-24'>
      <h1 className='text-2xl md:text-4xl text-white font-bold'>Experience</h1>

      <div className='flex flex-wrap items-center justify-around'>
        <div className='flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10'>
          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
            <FaHtml5 color='#E34F26' size={50} />
          </span>

          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
            <FaCss3 color='#1572B6' size={50} />
          </span>

          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
            <FaReact color='#61DAFB' size={50} />
          </span>

          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
            <FaJs color='#F7DF1E' size={50} />
          </span>

          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
            <SiTailwindcss color='#009efaff' size={50} />
          </span>

          <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
            <SiPython color='#3776AB' size={50} />
          </span>
        </div>

        <div className='flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4 items-center'>
          <FaGoogle color='#4285F4' size={50} />
          <span className='text-white'>
            <h2 className='leading-tight'>
              Android Developer Virtual Internship, Google
            </h2>
            <p className='text-sm leading-tight font-thin'>
              July 2025 - September 2025
            </p>
            <ul>
              <li>- Worked as Android Developer</li>
              <li>- Intern</li>
            </ul>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Experience
