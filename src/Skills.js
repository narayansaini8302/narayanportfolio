import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "Tailwind CSS", level: 85 },
  { name: "Git", level: 80 },
  { name: "CPP programming", level: 70 }
];

// Scroll animation wrapper
const ScrollAnimation = ({ children, direction = "up", delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const variants = {
    hidden: { opacity: 0, x: direction === "left" ? -50 : direction === "right" ? 50 : 0, y: direction === "up" ? 30 : 0 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, delay } }
  };
  return <motion.div ref={ref} variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"}>{children}</motion.div>;
};

const Skills = () => {
  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] overflow-hidden">

      {/* Floating gold particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#C69749] opacity-30"
          initial={{ y: -50 }}
          animate={{ y: [0, 50, 0], x: [0, 20, -20, 0] }}
          transition={{ duration: 5 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: Math.random() * 100 + "%", left: Math.random() * 100 + "%" }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto text-center md:text-left">

        <h2 className="text-4xl font-bold text-white mb-4">
          My <span className="text-[#C69749]">Skills</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Here are the technologies and tools I work with on a regular basis.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Technical Skills */}
          <ScrollAnimation direction="left">
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-white font-medium">{skill.name}</span>
                    <span className="text-gray-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-3">
                    <motion.div
                      className="bg-[#C69749] h-3 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2, delay: index * 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollAnimation>

          {/* Professional Skills */}
          <ScrollAnimation direction="right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Problem Solving", desc: "Analytical approach to breaking down complex issues", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
                { title: "Teamwork", desc: "Collaborative approach to achieving common goals", icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" },
                { title: "Creativity", desc: "Innovative solutions to design challenges", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
                { title: "Time Management", desc: "Efficient workflow and deadline adherence", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" }
              ].map((skill, idx) => (
                <div key={idx} className="bg-[#1A1A1A] p-6 rounded-3xl shadow-[0_0_20px_rgba(198,151,73,0.25)] hover:shadow-[0_0_40px_rgba(198,151,73,0.45)] transition-shadow">
                  <div className="text-[#C69749] mb-2">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={skill.icon} />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{skill.title}</h4>
                  <p className="text-gray-400">{skill.desc}</p>
                </div>
              ))}
            </div>
          </ScrollAnimation>

        </div>
      </div>
    </section>
  );
};

export default Skills;
