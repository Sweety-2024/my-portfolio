import React from 'react'
import html from '../assets/download1.png'
import react from '../assets/download (2).jpg'
import express from '../assets/download7.png'
import mongo from '../assets/download4.png'
import reactlogo from '../assets/download5.png'
import nodejs from '../assets/download (3).jpg'
import js from '../assets/download6.png'
import tailwind from '../assets/download8.png'


const Skill = () => {
  return (
<div id="skills" className="bg-slate-950  px-6 py-10">
      
      <h1 className="text-5xl text-white py-2 px-4">
        My Skills
      </h1>
      <hr className="border-slate-700 mt-2 mx-4" />

      <div className="flex flex-wrap justify-center gap-8 py-10 px-2">
        
        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={html} alt="HTML" className="logo" />
        </div>


        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={js} alt="JavaScript" className="logo" />
        </div>

        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={react} alt="React" className="logo" />
        </div>

        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={reactlogo} alt="React Logo" className="logo" />
        </div>

        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={nodejs} alt="Node.js" className="logo" />
        </div>

        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={express} alt="Express" className="logo" />
        </div>

        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={mongo} alt="MongoDB" className="logo" />
        </div>

        <div className="bg-slate-900 p-4 rounded-xl">
          <img src={tailwind} alt="" className="logo" />
        </div>

      </div>
    </div>
  )
}

export default Skill
