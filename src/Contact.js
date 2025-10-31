import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_de1o8is",        // ✅ your EmailJS Service ID
        "template_xlbx6an",       // ✅ your EmailJS Template ID
        form.current,
        "kX2Rjy61xxGCFmpFy"       // ✅ your public key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send message. Try again later.");
          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] relative overflow-hidden">

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <span
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#C69749] opacity-30 animate-float"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto text-center md:text-left relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4">
          Get In <span className="text-[#C69749]">Touch</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Have a project in mind or want to discuss opportunities? Feel free to reach out!
        </p>

        <div className="flex flex-col md:flex-row gap-12">

          {/* Contact Form */}
          <div className="md:w-1/2">
            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-6 bg-[#1a1a1a] p-8 rounded-xl shadow-lg border border-[#C69749]"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="Enter Your Name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#0D0D0D] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C69749]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="example@gmail.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#0D0D0D] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C69749]"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-white mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Project Inquiry"
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#0D0D0D] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C69749]"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white mb-1">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="Hello, I'd like to talk about..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#0D0D0D] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C69749]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#C69749] text-black font-semibold rounded-lg hover:bg-[#d3a25a] transition-all shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="md:w-1/2">
            <div className="bg-[#1a1a1a] p-8 rounded-xl shadow-lg border border-[#C69749] text-gray-400 space-y-6">
              <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>

              {/* Info Items */}
              {[
                { title: "Phone", value: "+91 8302104624", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
                { title: "Email", value: "narayansaini8302@gmail.com", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
                { title: "Location", value: "India (Rajasthan)", icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
                { title: "Status", value: "B.Tech CSE Student", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="text-[#C69749] mt-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div className="mt-6">
                <h4 className="text-white font-medium mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  <a href="https://www.linkedin.com/in/narayan-mali-396936278/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C69749] transition-colors">
                    LinkedIn
                  </a>
                  <a href="https://github.com/narayansaini8302" target="_blank" rel="noopener noreferrer" className="hover:text-[#C69749] transition-colors">
                    GitHub
                  </a>
                  <a href="https://www.instagram.com/narayanmali01/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C69749] transition-colors">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Contact;
