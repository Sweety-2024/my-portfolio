import React from 'react'
import job from '../assets/image.png'

const Projects = () => {
  return (
    <div id='project' className='px-6 py-5 bg-slate-950'>
      <h1 className='text-5xl py-2 px-4 text-white'>My Projects</h1>
      <hr className='border-slate-700 mt-2' />

      <div className="flex flex-wrap justify-center gap-6 py-6">

        {/* Card 1 */}
        <div className='border border-slate-700 bg-slate-900 h-full rounded-lg'>
          <img
            src={job}
            alt="job"
            className="w-96 h-full object-cover"
          />
          <div className='ml-4 mt-2 py-2 text-slate-300'>
            <h3 className='text-lg text-indigo-400'>Job Portal website</h3>
            <h3>React site</h3>
            <div className='flex gap-2 py-3'>
              <a
                className='rounded-2xl bg-indigo-500 px-3 py-2 text-white hover:bg-indigo-600'
                href="https://vercel.com/new?teamSlug=sweetys-projects-81041d77"
              >
                Live demo
              </a>
              <a
                className='rounded-2xl bg-slate-800 px-3 py-2 text-white hover:bg-slate-700'
                href=""
              >
                Git hub
              </a>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className='border border-slate-700 bg-slate-900 h-full rounded-lg'>
          <img
            src={job}
            alt="job"
            className="w-96 h-full object-cover"
          />
          <div className='ml-4 mt-2 py-2 text-slate-300'>
            <h3 className='text-lg text-indigo-400'>Job Portal website</h3>
            <h3>React site</h3>
            <div className='flex gap-2 py-3'>
              <a
                className='rounded-2xl bg-indigo-500 px-3 py-2 text-white hover:bg-indigo-600'
                href="https://vercel.com/new?teamSlug=sweetys-projects-81041d77"
              >
                Live demo
              </a>
              <a
                className='rounded-2xl bg-slate-800 px-3 py-2 text-white hover:bg-slate-700'
                href=""
              >
                Git hub
              </a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className='border border-slate-700 bg-slate-900 h-full rounded-lg'>
          <img
            src={job}
            alt="job"
            className="w-96 h-full object-cover"
          />
          <div className='ml-4 mt-2 py-2 text-slate-300'>
            <h3 className='text-lg text-indigo-400'>Job Portal website</h3>
            <h3>React site</h3>
            <div className='flex gap-2 py-3'>
              <a
                className='rounded-2xl bg-indigo-500 px-3 py-2 text-white hover:bg-indigo-600'
                href="https://vercel.com/new?teamSlug=sweetys-projects-81041d77"
              >
                Live demo
              </a>
              <a
                className='rounded-2xl bg-slate-800 px-3 py-2 text-white hover:bg-slate-700'
                href=""
              >
                Git hub
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Projects
