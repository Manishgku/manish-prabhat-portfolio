import { motion } from "framer-motion";
import {
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
} from "react-icons/fa";
import { SiPandas, SiNumpy, SiMysql } from "react-icons/si";
import { FaChartBar, FaFileExcel } from "react-icons/fa";


const skills = [
  { name: "Python", icon: <FaPython size={40} />, color: "text-yellow-400" },
  { name: "SQL", icon: <SiMysql size={40} />, color: "text-blue-400" },
{
  name: "Power BI",
  icon: <FaChartBar size={40} />,
  color: "text-yellow-500",
},
  {
  name: "Excel",
  icon: <FaFileExcel size={40} />,
  color: "text-green-500",
},
  { name: "Pandas", icon: <SiPandas size={40} />, color: "text-white" },
  { name: "NumPy", icon: <SiNumpy size={40} />, color: "text-blue-300" },
  { name: "Git", icon: <FaGitAlt size={40} />, color: "text-orange-500" },
  { name: "GitHub", icon: <FaGithub size={40} />, color: "text-gray-200" },
  { name: "HTML5", icon: <FaHtml5 size={40} />, color: "text-orange-600" },
  { name: "CSS3", icon: <FaCss3Alt size={40} />, color: "text-blue-500" },
  { name: "JavaScript", icon: <FaJsSquare size={40} />, color: "text-yellow-300" },
  { name: "Database", icon: <FaDatabase size={40} />, color: "text-cyan-400" },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-28 px-6 bg-gradient-to-b from-black to-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          My <span className="text-blue-500">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center hover:border-blue-500 transition-all duration-300"
            >
              <div className={skill.color}>{skill.icon}</div>

              <h3 className="mt-5 text-lg font-semibold">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;