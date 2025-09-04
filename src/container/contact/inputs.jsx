import React from "react";

export default function ContactForm() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/your-background.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 " />

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-3xl px-6">
        <form className="space-y-4">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name*"
              className="w-full p-3 bg-black/50 text-white placeholder-gray-300 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Last Name*"
              className="w-full p-3 bg-black/50 text-white placeholder-gray-300 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="email"
              placeholder="Email*"
              className="w-full p-3 bg-black/50 text-white placeholder-gray-300 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="tel"
              placeholder="Phone No.*"
              className="w-full p-3 bg-black/50 text-white placeholder-gray-300 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject*"
            className="w-full p-3 bg-black/50 text-white placeholder-gray-300 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* Message */}
          <textarea
            placeholder="Message..."
            rows="5"
            className="w-full p-3 bg-black/50 text-white placeholder-gray-300 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            SEND E-MAIL
          </button>
        </form>
      </div>
    </div>
  );
}
