import React from 'react'
import pic from '../assets/photo.jpeg'

const Home = () => {
  return (
    <div
      id="home"
      className="flex flex-col md:flex-row items-center gap-8
                 px-6 md:px-10 py-10 bg-slate-800"
    >
      
      <div className="flex justify-center md:justify-start w-full md:w-1/2">
        <img
          src={pic}
          alt="portfolio"
          className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72
                     object-cover rounded-full shadow-lg mt-6"
        />
      </div>

      <div className="flex flex-col items-center md:items-start
                      justify-center text-center md:text-left
                      px-2 sm:px-6 py-6 w-full md:w-1/2">
        
        <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
          Sweety Kumari
        </h1>

        <h3 className="text-lg sm:text-2xl md:text-4xl
                       bg-indigo-500 text-white
                       px-4 py-2 rounded-2xl mb-6">
          Frontend Developer
        </h3>

        <p className="text-slate-300 text-sm sm:text-base md:text-lg
                      leading-relaxed max-w-xl">
          Hi, I’m Sweety Kumari, a passionate Frontend Developer with basic backend knowledge.
          Skilled in React, Node.js, and MongoDB. I build interactive web applications like
          Job Portals and Student Management Systems to create efficient digital solutions.
        </p>
      </div>

    </div>
  )
}

export default Home
