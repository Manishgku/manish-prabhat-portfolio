export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold text-blue-500">
          Manish
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">

          <li className="hover:text-white cursor-pointer">
            <a href="#home">Home</a>
          </li>

          <li className="hover:text-white cursor-pointer">
            <a href="#about">About</a>
          </li>

          <li className="hover:text-white cursor-pointer">
            <a href="#skills">Skills</a>
          </li>

          <li className="hover:text-white cursor-pointer">
            <a href="#projects">Projects</a>
          </li>

          <li className="hover:text-white cursor-pointer">
            <a href="#contact">Contact</a>
          </li>

        </ul>

      </div>
    </nav>
  )
}
