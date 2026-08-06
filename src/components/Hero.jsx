import { motion } from "framer-motion";
import profilePic from "../assets/profile.jpg";
import { FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white px-6"
    >
      {/* Glowing background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] bg-purple-600/20 rounded-full blur-[130px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
      >
        {/* Profile photo with glow ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-xl opacity-60 animate-pulse" />
          <img
            src={profilePic}
            alt="Manish Prabhat"
            className="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-blue-500/60 shadow-[0_0_40px_rgba(59,130,246,0.5)]"
          />
        </motion.div>

        <p className="text-blue-400 font-medium tracking-widest text-sm mb-3 uppercase">
          Welcome to my portfolio
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Manish Prabhat
          </span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-300 font-medium mb-6">
          Aspiring Data Analyst
        </h2>

        <p className="text-gray-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
          Turning data into meaningful business insights using Python, SQL,
          Excel and Power BI.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-8 mt-2">
          <a
            href="#projects"
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition px-8 py-3 rounded-full font-semibold shadow-[0_0_25px_rgba(59,130,246,0.4)]"
          >
            View Projects
          </a>

          {/* Get In Touch with Download Resume overlapping on top */}
          <div className="relative">
            <a
              href="#contact"
              className="block border border-gray-600 hover:border-blue-500 transition px-12 py-4 rounded-full font-semibold text-lg"
            >
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="absolute -right-8 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition px-5 py-2.5 rounded-full font-semibold text-sm shadow-[0_0_20px_rgba(59,130,246,0.5)] border-2 border-black"
            >
              <FaDownload className="text-xs" />
              Download Resume
            </a>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 flex flex-col items-center text-gray-500 text-xs tracking-widest"
      >
        SCROLL
        <div className="w-[1px] h-8 bg-gradient-to-b from-gray-500 to-transparent mt-2" />
      </motion.div>
    </section>
  );
};

export default Hero;


