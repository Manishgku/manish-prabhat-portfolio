import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-gradient-to-b from-slate-950 to-black"
    >
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-5"
        >
          Get In <span className="text-blue-500">Touch</span>
        </motion.h2>

        <p className="text-gray-400 text-lg mb-16">
          I'm open to internships, freelance work and Data Analyst opportunities.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white/5 rounded-3xl border border-white/10 p-8">

            <div className="flex items-center gap-4 mb-6">
              <FaEnvelope className="text-blue-500 text-2xl"/>
              <span>manishprabhat719@gmail.com</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <FaPhone className="text-blue-500 text-2xl"/>
              <span>+91 95469 67409</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-blue-500 text-2xl"/>
              <span>Darbhanga, Bihar, India</span>
            </div>

          </div>

          <div className="bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center gap-6">

            <a
              href="https://github.com/Manishgku"
              target="_blank"
              className="bg-slate-800 hover:bg-blue-600 transition p-4 rounded-xl flex items-center justify-center gap-3"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/manish-prabhat-02912b353/"
              target="_blank"
              className="bg-slate-800 hover:bg-blue-600 transition p-4 rounded-xl flex items-center justify-center gap-3"
            >
              <FaLinkedin />
              LinkedIn
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;