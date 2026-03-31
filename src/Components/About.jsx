import React from 'react'

const About = () => {
  return (
    <section className='py-16 px-8 bg-brown text-center'>
        <h2 className='text-3xl font-bold mb-6'>About Me</h2>
        <p className='max-w-2xl mx-auto text-grey-600'>I am a web developer passionate about creating modern, user‑friendly web experiences. My focus is on writing clean, efficient code and designing interfaces that feel intuitive and engaging. 
            Whether it’s building responsive layouts, optimizing performance, 
            or experimenting with new technologies, I love solving problems and bringing ideas to life on the web.</p>
            <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-4">Skills</h3>

        <div className="flex flex-wrap justify-center gap-4">
          <span className=" bg-amber-100 px-4 py-2 rounded-lg text-red-300  hover:bg-red-400 ">HTML</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">CSS</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">JavaScript</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">React</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">Tailwind CSS</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">MongodB</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">Express.js</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">Node.js</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">Redux</span>
          <span className=" bg-amber-100 px-4 py-2 rounded-lg  text-red-300 hover:bg-red-400">Version Control</span>
        </div>
      </div>

    </section>
  )
}

export default About