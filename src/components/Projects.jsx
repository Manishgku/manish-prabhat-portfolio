import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import attendanceApp from "../assets/attendance-app.png";
import id_card_detector from "../assets/id_card_detector.jpg";

const projects = [
  {
     title: "AI Smart Attendance System",
    description:
      "AI-based Smart Attendance System using Face Recognition and Voice Authentication for secure, automated attendance management. Enables real-time biometric verification and prevents proxy attendance.",
    tech: ["Python", "OpenCV", "Streamlit", "Supabase", "Resemblyzer"],
    badge: "🏆 University-Level First Prize",
    github: "https://github.com/Manishgku/Manish-durgesh-",
    image: attendanceApp,
    
  },
  {
    title: "ID Card Detector System",
    description:
      "A system that detects and extracts information from ID cards using computer vision and image processing techniques, reducing manual data entry effort.",
    tech: ["Python", "OpenCV", "Image Processing"],
    badge: null,
    github: "https://github.com/Manishgku/id-card-detector",
    image: id_card_detector,
  },
  {
    title: "Railway Vision AI — Data Analysis",
    description:
      "An AI-based data analysis project for the railway domain, applying analytics techniques to derive meaningful insights from railway-related data.",
    tech: ["Python", "Data Analysis", "AI"],
    badge: "🚧 In Progress",
    github: "https://github.com/Manishgku",
    image: null,
  },
  
];

const Projects = () => {
  return (
    <section id="projects" className="bg-black text-white py-20 px-6 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-center">
          My <span className="text-blue-500">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500 transition group"
            >
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                title="View on GitHub"
                className="absolute top-5 right-5 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-gray-800/80 backdrop-blur border border-gray-700 text-gray-300 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all"
              >
                <FaGithub className="text-lg" />
              </a>

              {project.image && (
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              )}

              <div className="p-6">
                {project.badge && (
                  <span className="inline-block bg-blue-600/20 text-blue-400 text-xs font-medium px-3 py-1 rounded-full mb-3">
                    {project.badge}
                  </span>
                )}
                <h3 className="text-xl font-semibold mb-2 pr-8">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span
                      key={j}
                      className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;


