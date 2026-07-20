import { motion } from "framer-motion";
import { FaGithub, FaArrowRight } from "react-icons/fa";

const projects = [
  {
    title: "AI Smart Attendance System",
    description:
      "An AI-powered attendance system using Face Recognition and Voice Authentication with Python, Streamlit, Supabase and Resemblyzer.",
    tech: [
      "Python",
      "OpenCV",
      "Streamlit",
      "Supabase",
      "Face Recognition",
    ],
    github: "https://github.com/Manishgku",
    live: "#",
    featured: true,
  },
  {
    title: "ID Card Detector System",
    description:
      "Detects and extracts information from ID cards using Computer Vision and OCR techniques.",
    tech: [
      "Python",
      "OpenCV",
      "OCR",
      "Image Processing",
    ],
    github: "https://github.com/Manishgku/id-card-detector",
    live: "#",
    featured: false,
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Featured <span className="text-blue-500">Projects</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 backdrop-blur-xl"
            >

              {project.featured && (
                <span className="inline-block mb-5 px-4 py-1 rounded-full bg-blue-600 text-sm">
                  ⭐ Featured Project
                </span>
              )}

              <h3 className="text-3xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-8 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-8">

                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm"
                  >
                    {item}
                  </span>
                ))}

              </div>

              <div className="flex gap-5">

                
                <a
  href={project.github}
  target="_blank"
    rel="noopener noreferrer"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-blue-600 transition"
>
                  <FaGithub />
                  GitHub
                </a>

               <a
  href={project.live}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-blue-500 hover:bg-blue-600 transition"
>
  Live Demo
  <FaArrowRight />
</a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;