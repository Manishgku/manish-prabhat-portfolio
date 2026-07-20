import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaChartLine } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-gradient-to-b from-[#020617] to-black"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-5"
        >
          About <span className="text-blue-500">Me</span>
        </motion.h2>

        <motion.p
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          transition={{ delay:.2 }}
          viewport={{ once:true }}
          className="text-center text-gray-400 max-w-3xl mx-auto leading-8 text-lg mb-16"
        >
          I'm a passionate Computer Science student who enjoys transforming raw
          data into meaningful insights. My goal is to become a professional
          Data Analyst by building impactful projects using Python, SQL,
          Power BI and Excel.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
          whileHover={{ y:-8 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

            <FaGraduationCap className="text-4xl text-blue-500 mb-6"/>

            <h3 className="text-2xl font-semibold mb-3">
              Education
            </h3>

            <p className="text-gray-400">
              B.Tech Computer Science & Engineering
            </p>

            <p className="text-gray-500 mt-2">
              Guru Kashi University
            </p>

            <p className="text-blue-400 mt-3">
              Current CGPA: 7.8 (Till 5th Semester)
            </p>

          </motion.div>

          <motion.div
          whileHover={{ y:-8 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

            <FaMapMarkerAlt className="text-4xl text-blue-500 mb-6"/>

            <h3 className="text-2xl font-semibold mb-3">
              Location
            </h3>

            <p className="text-gray-400">
              Darbhanga
            </p>

            <p className="text-gray-500">
              Bihar, India
            </p>

          </motion.div>

          <motion.div
          whileHover={{ y:-8 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

            <FaChartLine className="text-4xl text-blue-500 mb-6"/>

            <h3 className="text-2xl font-semibold mb-3">
              Career Goal
            </h3>

            <p className="text-gray-400 leading-7">
              Aspiring Data Analyst passionate about Python,
              SQL, Excel, Power BI and Data Visualization.
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default About