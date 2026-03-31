import React from 'react'

const Contactme = () => {
  return (
    <section className="py-16 px-8 bg-white text-center">
      
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      <p className="text-gray-600 mb-6">
        Feel free to reach out for collaborations or just a friendly hello 👋
      </p>

      <div className="flex flex-col items-center gap-4">
        
        <input
          type="text"
          placeholder="Your Name"
          className="w-full max-w-md px-4 py-2 border rounded-lg"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full max-w-md px-4 py-2 border rounded-lg"
        />

        <textarea
          placeholder="Your Message"
          className="w-full max-w-md px-4 py-2 border rounded-lg"
          rows="4"
        ></textarea>

        <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
          Send Message
        </button>

      </div>

    </section>
  );
}

export default Contactme;