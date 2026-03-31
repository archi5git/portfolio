import React from 'react'

const Work = () => {

  return (
    <section className="py-16 px-8 bg-gray-100 text-center">
      
      <h2 className="text-3xl font-bold mb-10">My Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Project 1 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2">Auto Rickshaw System</h3>
          <p className="text-gray-600 mb-4">
            Zone-based auto management system a real-world project using Mern Stack.
          </p>
          <button className="text-blue-500 hover:underline">
            View Project
          </button>
        </div>

        {/* Project 2 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2">Productivity Manager</h3>
          <p className="text-gray-600 mb-4">
            Task management app with clean UI and features.
          </p>
          <button className="text-blue-500 hover:underline">
            View Project
          </button>
        </div>

        {/* Project 3 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2">Portfolio Website</h3>
          <p className="text-gray-600 mb-4">
            Personal portfolio built using React and Tailwind.
          </p>
          <button className="text-blue-500 hover:underline">
            View Project
          </button>
        </div>

      </div>

    </section>
  );
}

export default Work;