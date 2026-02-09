import React from 'react'
import { IoLogoLinkedin } from "react-icons/io5"
import { FaGithub } from "react-icons/fa"
import { MdOutlineEmail } from "react-icons/md"

const Contact = () => {
  return (
    <div id='contact'>
      <div className='px-6 py-10 bg-slate-950'>
        
        <h1 className='text-5xl py-2 px-4 text-white'>
          Get In Touch
        </h1>
        <hr className='border-slate-700 mt-2 mx-4' />

        <div className='flex flex-col gap-6 mt-8 px-6 text-slate-300'>

          <a
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 hover:text-indigo-400 transition"
          >
            <IoLogoLinkedin className="w-10 h-10 text-indigo-400" />
            <span className="text-lg">LinkedIn</span>
          </a>

          <a
            href="mailto:sweetymehto01@gmail.com"
            className="flex items-center gap-4 hover:text-indigo-400 transition"
          >
            <MdOutlineEmail className="w-10 h-10 text-indigo-400" />
            <span className="text-lg">sweetymehto01@gmail.com</span>
          </a>

          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 hover:text-indigo-400 transition"
          >
            <FaGithub className="w-10 h-10 text-indigo-400" />
            <span className="text-lg">GitHub</span>
          </a>

        </div>
      </div>
    </div>
  )
}

export default Contact
