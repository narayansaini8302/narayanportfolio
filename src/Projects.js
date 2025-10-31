import e from './assests/ecomerce.jpg'
import p from './assests/port.png'
import t from './assests/task.png'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured online store with cart functionality and payment processing.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    image: e,
    link: "#"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A productivity application for organizing tasks with drag-and-drop functionality.",
    tags: ["React", "Firebase", "Material UI"],
    image: t,
    link: "#"
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "A responsive portfolio website built with modern web technologies.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    image: p,
    link: "#"
  }
];

// Scroll animation wrapper
const ScrollAnimation = ({ children, direction = "up", delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  const variants = {
    hidden: {
      opacity: 0,
      x: direction === "left" ? -100 : direction === "right" ? 100 : 0,
      y: direction === "up" ? 50 : direction === "down" ? -50 : 0
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, delay }
    }
  }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  )
}

const Projects = () => {
  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] overflow-hidden">
      
      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#C69749] opacity-30"
          initial={{ y: -50 }}
          animate={{ y: [0, 50, 0], x: [0, 20, -20, 0] }}
          transition={{ duration: 5 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          My <span className="text-[#C69749]">Projects</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Here are some of my recent projects. Each one was built to solve specific problems and deliver exceptional user experiences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ScrollAnimation key={project.id} direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.2}>
              <div className="rounded-3xl overflow-hidden shadow-[0_0_20px_rgba(198,151,73,0.25)] hover:shadow-[0_0_40px_rgba(198,151,73,0.45)] transition-shadow transform hover:scale-105 bg-[#1A1A1A]">
                
                <div className="h-60 flex items-center justify-center overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-6 text-left">
                  <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 bg-[#C69749]/20 text-[#C69749] text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="inline-block px-4 py-2 text-[#C69749] border border-[#C69749] rounded-lg hover:bg-[#C69749]/20 transition-all"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects;
