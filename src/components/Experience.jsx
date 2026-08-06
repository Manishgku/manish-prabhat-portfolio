import { motion } from "framer-motion";
import { FaBriefcase, FaTrophy, FaCertificate, FaMicrophone, FaLightbulb } from "react-icons/fa";

const experience = [
  {
    icon: <FaBriefcase />,
    title: "Data Analytics Intern",
    org: "Internship Studio (Remote)",
    date: "Jul 2026 – Oct 2026",
    detail:
      "Learning and applying data analysis and AI analytics techniques on real-world tasks — data cleaning, exploratory analysis, and reporting using Python and Excel. Building proficiency in AI-powered Excel workflows and SQL/pandas.",
  },
  {
    icon: <FaBriefcase />,
    title: "Data Analytics Intern",
    org: "Tutedude (Remote)",
    date: "Ongoing",
    detail:
      "Strengthening practical skills in AI-driven data analytics and reporting through hands-on assignments.",
  },
];

const achievements = [
  {
    icon: <FaCertificate />,
    title: "NIELIT Big Data & Data Science Bootcamp",
    org: "National Institute of Electronics & Information Technology",
    date: "April 2025",
    detail: "Completed with performance rating: Excellent",
  },
  {
    icon: <FaTrophy />,
    title: "1st Prize — Departmental Tech Challenge",
    org: "Guru Kashi University",
    date: "2025",
    detail: "Presented AI Smart Attendance System (Face Recognition + Voice Authentication)",
  },
  {
    icon: <FaTrophy />,
    title: "1st Prize — Engineering Day Quiz Competition",
    org: "Guru Kashi University",
    date: "2025",
    detail: "Competed among top engineering students across departments",
  },
  {
    icon: <FaMicrophone />,
    title: "Paper/Poster Presentation",
    org: "International Conference on AI, Computer & Electrical Engineering (ICACEE)",
    date: "2025",
    detail: "Certificate of presentation awarded",
  },
  {
    icon: <FaLightbulb />,
    title: "EMPRESARIO 2026",
    org: "Entrepreneurship Development Institute of India (EDII), Ahmedabad",
    date: "2026",
    detail: "Participated in a technology business idea pitch competition (regional/institutional round)",
  },
];

const TimelineGroup = ({ heading, items }) => (
  <div className="mb-14 last:mb-0">
    <h3 className="text-xl font-semibold text-white mb-6">{heading}</h3>
    <div className="relative border-l-2 border-gray-800 pl-8 space-y-8">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="relative"
        >
          <span className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] shadow-[0_0_10px_rgba(59,130,246,0.7)]">
            {item.icon}
          </span>
          <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-5 hover:border-blue-500/60 transition">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <h4 className="font-semibold text-white">{item.title}</h4>
              <span className="text-xs text-blue-400">{item.date}</span>
            </div>
            <p className="text-sm text-gray-400 mb-1">{item.org}</p>
            <p className="text-sm text-gray-300">{item.detail}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative bg-gray-950 text-white py-24 px-6 md:px-16 overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto"
      >
        <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3 text-center">
          My Journey
        </p>
        <h2 className="text-4xl font-bold mb-12 text-center">
          Experience & <span className="text-blue-500">Achievements</span>
        </h2>

        <TimelineGroup heading="Internship Experience" items={experience} />
        <TimelineGroup heading="Certifications & Achievements" items={achievements} />
      </motion.div>
    </section>
  );
};

export default Experience;
