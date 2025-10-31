import myphoto from './assests/myphoto.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] relative overflow-hidden">

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <span
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#C69749] opacity-30"
          style={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            animation: `float 6s ease-in-out infinite ${Math.random() * 5}s`
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto text-center md:text-left">
        <h2 className="text-4xl font-bold text-white mb-12">
          About <span className="text-[#C69749]">Me</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Photo */}
          <div className="md:w-1/3 flex justify-center">
            <div className="w-64 h-64 rounded-lg overflow-hidden shadow-lg border-4 border-[#C69749]">
              <img src={myphoto} alt="My Photo" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Info */}
          <div className="md:w-2/3 text-left">
            <h3 className="text-2xl font-semibold text-white mb-4">Who am I?</h3>
            <p className="text-gray-400 mb-6">
              I'm a passionate frontend developer with 1 years of experience building responsive and user-friendly web applications. I specialize in React, JavaScript, and modern CSS frameworks like Tailwind CSS.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-gray-400">
              <div>
                <h4 className="font-medium text-white mb-1">Name:</h4>
                Narayan Mali
              </div>
              <div>
                <h4 className="font-medium text-white mb-1">Email:</h4>
                narayansaini8302@gmail.com
              </div>
              <div>
                <h4 className="font-medium text-white mb-1">From:</h4>
                India (Rajasthan)
              </div>
              <div>
                <h4 className="font-medium text-white mb-1">Experience:</h4>
                Intern
              </div>
            </div>

            {/* Download Resume Button */}
            <a
              href="./resume.pdf"   // place your resume.pdf in the public folder
              download="NarayanMali_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-[#C69749] text-black font-semibold rounded-lg hover:bg-[#d3a25a] transition-all"
            >
              Download Resume
            </a>

          </div>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </section>
  );
};

export default About;
