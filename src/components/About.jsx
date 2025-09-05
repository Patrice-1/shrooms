import React from 'react'

function About() {
  return (
    <div>
        <h1 className="text-4xl font-bold text-center mt-10">About the Shrooms App</h1>
        <p className="text-lg text-center mt-4">
            This application is designed to provide information about various types of mushrooms, their benefits, and how to use them safely.
        </p>
        <div className="flex justify-center mt-8">
            <img src="/path/to/your/about-image.jpg" alt="About Shrooms" className="w-64 h-64 rounded-full shadow-lg" />
        </div>
      
    </div>
  )
}

export default About
