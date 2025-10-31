import myphoto from "./assests/myphoto.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-[#0D0D0D] flex items-center justify-center overflow-hidden">
      
      {/* Floating Neon Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-[#C69749] opacity-30"
          initial={{ y: -50 }}
          animate={{ y: [0, 50, 0], x: [0, 20, -20, 0] }}
          transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
        />
      ))}

      {/* Diagonal Background */}
      <div className="absolute w-full h-full bg-gradient-to-br from-[#0D0D0D] via-[#1A1A1A]/50 to-black skew-y-[-5deg] origin-top-left"></div>

      {/* Hero Content */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Text Card */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="md:w-1/2 p-8 bg-[#1A1A1A]/70 backdrop-blur-md rounded-2xl shadow-lg space-y-6"
        >
          <p className="text-[#C69749] uppercase tracking-widest text-sm">Full Stack Developer</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Building <span className="text-[#C69749]">Futuristic</span><br />
            Digital Experiences
          </h1>
          <p className="text-gray-400 max-w-md">
            I specialize in creating modern, responsive, and interactive web applications using cutting-edge technologies.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="px-6 py-3 bg-[#C69749] text-black rounded-lg font-semibold hover:scale-105 transition">
              Projects
            </a>
            <a href="#contact" className="px-6 py-3 border border-[#C69749] text-[#C69749] rounded-lg hover:bg-[#1A1A1A] transition">
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#C69749]/20 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-all"></div>
            <img
              src={myphoto}
              alt="Profile"
              className="relative w-72 md:w-80 h-96 rounded-3xl border border-[#C69749] shadow-[0_0_40px_rgba(198,151,73,0.35)] object-cover hover:scale-105 transition-transform"
            />
          </div>
        </motion.div>

      </section>
    </div>
  );
};

export default Hero;
