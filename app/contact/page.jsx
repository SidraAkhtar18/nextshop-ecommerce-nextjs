'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill all fields');
      return;
    }

    // Backend/API call can be added here

    setStatus('Thank you for contacting us!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <main className="min-h-screen mt-10 bg-gradient-to-br from-purple-300 via-purple-200 to-purple-400 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full p-10   rounded-3xl shadow-2xl border border-purple-700">
        <h2 className="text-4xl font-extrabold mb-8 text-purple drop-shadow-lg text-center tracking-wide">
          Contact Us
        </h2>
         {status && (
          <p className={`mt-8 text-center font-semibold tracking-wide ${
            status.includes('Thank') ? 'text-black-400' : 'text-purple-600'
          } animate-fadeIn`}>
            {status}
          </p>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <label className="text-black-300 font-semibold tracking-wide">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full p-4 rounded-lg border border-purple-600 bg-purple-300 bg-opacity-60 text-white placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500 transition-shadow duration-300"
          />

          <label className="text-black-300 font-semibold tracking-wide">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full p-4 rounded-lg border border-purple-600 bg-purple-300 bg-opacity-60 text-white placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500 transition-shadow duration-300"
          />

          <label className="text-black-300 font-semibold tracking-wide">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="6"
            placeholder="Your Message"
            className="w-full p-4 rounded-lg border border-purple-600 bg-purple-300 bg-opacity-60 text-white placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-500 transition-shadow duration-300 resize-none"
          ></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-purple-900 text-white font-bold py-4 rounded-full shadow-lg hover:brightness-110 transition-transform duration-300 active:scale-95"
          >
            Send
          </button>
        </form>

       
      </div>
    </main>
  );
}
