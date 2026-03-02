import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
function App() {

  const [darkMode, setDarkMode] = useState(true);
  return (
<div className={darkMode ? "dark" : ""}>
  <div className="min-h-screen transition duration-500 dark:bg-gray-950 dark:text-white bg-white text-gray-900 px-6 md:px-20 py-10">
      {/* Navbar */}
      <nav className="flex justify-between items-center mb-16">

  <h1 className="text-xl font-bold text-purple-400">
    Sweetha R
  </h1>

  <div className="flex items-center">

    <div className="space-x-6 text-gray-700 dark:text-gray-300 hidden md:block mr-4">
      <a href="#about" className="hover:text-purple-400">About</a>
      <a href="#skills" className="hover:text-purple-400">Skills</a>
      <a href="#education" className="hover:text-purple-400">Education</a>
      <a href="#projects" className="hover:text-purple-400">Projects</a>
      <a href="#contact" className="hover:text-purple-400">Contact</a>
    </div>

    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 shadow-md hover:scale-110 transition duration-300"
    >
      {darkMode ? (
        <FaSun className="text-yellow-400 text-lg" />
      ) : (
        <FaMoon className="text-gray-500 dark:text-gray-400 text-lg" />
      )}
    </button>

  </div>

</nav>

{/* Hero Section */}
<header className="mb-20 flex flex-col md:flex-row items-center md:justify-between gap-10">

  {/* Left Content */}
  <div className="text-center md:text-left">
    <h2 className="text-4xl md:text-6xl font-bold text-purple-400">
      Sweetha R
    </h2>

<p className="text-gray-600 dark:text-gray-400 mt-4 text-lg">      Computer Science Student | Web Developer | UI/UX Enthusiast
    </p>

    <div className="mt-6 space-x-4">
      <a
        href="#contact"
        className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg transition duration-300"
      >
        Contact Me
      </a>

      <a
        href="/resume.pdf"
        download
        className="border border-purple-500 px-6 py-2 rounded-lg hover:bg-purple-600 transition duration-300"
      >
        Download Resume
      </a>
    </div>
  </div>

  {/* Profile Image */}
  <div>
    <img
      src="/profile.jpeg"
      alt="Sweetha R"
      className="w-60 h-60 object-cover rounded-full border-4 border-purple-500 shadow-lg"
    />
  </div>

</header>
      {/* About */}
      <section id="about" className="mb-20">
        <h2 className="text-2xl font-semibold text-purple-300 mb-4">
          About Me
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          I’m a B.E. Computer Science and Engineering student at PEC, currently in my third year.
          I have a strong interest in Web Development, Java, Python, and UI/UX Designing.
          I enjoy building efficient, user-friendly applications while continuously improving my
          technical skills. I have strong logical thinking and problem-solving abilities.
        </p>
      </section>
      {/* About Details Section */}
<section className="mb-20">
  <div className="grid md:grid-cols-2 gap-10">

    {/* Left Content */}
    <div>
      <h2 className="text-2xl font-semibold text-purple-300 mb-4">
        Education
      </h2>
      <p className="text-gray-700 dark:text-gray-300">
        B.E. CSE, Panimalar Engineering College
      </p>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        2023 — 2027
      </p>

      <h2 className="text-2xl font-semibold text-purple-300 mb-4">
        Location
      </h2>
<p className="text-gray-700 dark:text-gray-300 mb-6">        Pattukkottai,Thanjavur_Dt,Tamil Nadu, India.
      </p>

      <h2 className="text-2xl font-semibold text-purple-300 mb-4">
        Career Objective
      </h2>
      <p className="text-gray-700 dark:text-gray-300">
        Seeking a challenging role where I can apply my technical skills and grow in a dynamic environment.
      </p>
    </div>

    {/* Right Stats Section */}
    <div className="grid grid-cols-2 gap-6">

      <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl text-center hover:bg-purple-600 transition duration-300">
        <h3 className="text-3xl font-bold">8.9</h3>
        <p className="text-gray-400 mt-2">CGPA</p>
      </div>

      <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl text-center hover:bg-purple-600 transition duration-300">
        <h3 className="text-3xl font-bold">2</h3>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Internships</p>
      </div>

      <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl text-center hover:bg-purple-600 transition duration-300">
        <h3 className="text-3xl font-bold">2+</h3>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Certifications</p>
      </div>

      <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl text-center hover:bg-purple-600 transition duration-300">
        <h3 className="text-3xl font-bold">1+</h3>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Projects</p>
      </div>

    </div>
  </div>
</section>

      {/* Skills */}
      <section id="skills" className="mb-20">
        <h2 className="text-2xl font-semibold text-purple-300 mb-6">
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Java", "Python", "HTML", "CSS", "JavaScript", "React", "UI/UX Design", "Problem Solving"].map((skill) => (
            <div
              key={skill}
              className="bg-gray-100 dark:bg-gray-900 p-4 rounded-xl text-center hover:bg-purple-600 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="mb-20">
        <h2 className="text-2xl font-semibold text-purple-300 mb-4">
          Education
        </h2>
        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold">
            B.E. CSE, Panimalar Engineering College
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            2023 — 2027
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mb-20">
        <h2 className="text-2xl font-semibold text-purple-300 mb-6">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Student Attendance System
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              GPS & IP-based attendance system with image processing and QR code support.
              Built using Python and web technologies.
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Portfolio Website
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Personal portfolio built using React and Tailwind CSS with dark theme design.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2 className="text-2xl font-semibold text-purple-300 mb-6">
          Contact
        </h2>

        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl space-y-3">
<p className="text-gray-700 dark:text-gray-300 ">            📧 
            <a 
              href="mailto:sweetharadhakrishnan22@gmail.com" 
              className="text-purple-400 hover:underline ml-1"
            >
              sweetharadhakrishnan22@gmail.com
            </a>
          </p>

          <p className="text-gray-700 dark:text-gray-300">
            💼 
            <a 
              href="https://www.linkedin.com/in/sweetha-radhakrishnan-a278932b8/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:underline ml-1"
            >
              LinkedIn Profile
            </a>
          </p>
        </div>
      </section>

    </div>
      </div>
  
);
}

export default App;