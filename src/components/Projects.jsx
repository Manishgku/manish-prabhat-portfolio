import { motion } from "framer-motion";
import { FaGithub, FaCode } from "react-icons/fa";
import attendanceApp from "../assets/attendance-app.png";
import id_card_detector from "../assets/id_card_detector.jpg";
import parksmart from "../assets/parksmart.png";
import churnImg from "../assets/churn-prediction.png";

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
  {
    title: "ParkSmart – Car Parking Management System",
    description:
      "A full-stack web-based parking management system that manages parking slots, vehicle entry and exit, user bookings, and parking fee calculations through an admin dashboard.",
    tech: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript", "Gunicorn"],
    badge: "🚀 Live Project",
    github: "https://github.com/Manishgku/ParkSmart-Car-Parking-System",
    liveDemo: "https://parksmart-car-parking-system.onrender.com",
    image: parksmart, // <-- Yahan null ki jagah parksmart likh do
  
  },
  {
  title: "Customer Churn Prediction System",
  badge: "🚀 Live Project",
  description:
    "An end-to-end machine learning web app that predicts customer churn using classification models, featuring real-time risk scoring, automated retention tips, bulk CSV batch scoring, and model insights.",
  tech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
  github: "https://github.com/Manishgku/customer-churn-prediction",
  live: "https://customer-churn-prediction-8mwf44xdnbxxtkytq8xm4f.streamlit.app/",
  image: churnImg,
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
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -6 }}
              className="relative flex flex-col bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500 transition group"
            >
              {/* GitHub Floating Button */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                title="View on GitHub"
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-gray-900/90 backdrop-blur border border-gray-700 text-gray-300 shadow-lg group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white transition-all"
              >
                <FaGithub className="text-lg" />
              </a>

              {/* Image or Styled Placeholder for Uniform Card Heights */}
              <div className="w-full h-48 overflow-hidden bg-gray-800">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 via-gray-900 to-blue-950/40 text-gray-500 group-hover:scale-105 transition duration-500">
                    <FaCode className="text-3xl mb-2 text-blue-500/60" />
                    <span className="text-xs uppercase tracking-widest text-gray-400">
                      {project.tech[0]} Project
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                {project.badge && (
                  <div className="mb-3">
                    <span className="inline-block bg-blue-600/20 text-blue-400 text-xs font-medium px-3 py-1 rounded-full">
                      {project.badge}
                    </span>
                  </div>
                )}

                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-sm mb-5 leading-relaxed">
                  {project.description}
                </p>

                {/* Footer pushed to bottom via mt-auto */}
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((techItem) => (
                      <span
                        key={techItem}
                        className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition"
                    >
                      Live Demo ↗️
                    </a>
                  )}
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