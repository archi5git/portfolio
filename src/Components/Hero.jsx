import React from 'react'

const Hero = () => {
  return (
    <section className="h-[90vh] flex flex-col justify-center items-center text-center bg-amber-150">
      
      <h1 className="text-5xl font-bold mb-4">
        Hello, I am <span className="text-amber-200">Archi Mishra</span>
      </h1>

      <p className="text-lg text-gray-600 max-w-xl mb-6">
        I’m a web developer who crafts sleek, responsive websites with clean code and creative design. I turn ideas into digital experiences that are fast, functional, and fun to use. Always curious, always building.
      </p>

      <div className="flex gap-4">
        <button className="bg-amber-300 text-white px-6 py-2 rounded-lg hover:bg-amber-400">
          View Projects
        </button>

        <button className="border border-amber-300 text-amber-200 px-6 py-2 rounded-lg hover:bg-amber-400 hover:text-white">
          Contact Me
        </button>
      </div>

    </section>
  );
}

export default Hero;