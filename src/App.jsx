// App.js
import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Mail, Phone, MapPin, Calendar, User, Award, Coffee, ChevronRight, Briefcase, Code, PenTool, Globe, TrendingUp } from 'lucide-react';
import Navbar from './Component/Navbar';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'resume', 'skills', 'projects', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { name: 'Web Design', percentage: 95, icon: <PenTool className="w-5 h-5" /> },
    { name: 'Frontend Development', percentage: 90, icon: <Code className="w-5 h-5" /> },
    { name: 'UI/UX Design', percentage: 85, icon: <Globe className="w-5 h-5" /> },
    { name: 'Digital Marketing', percentage: 80, icon: <TrendingUp className="w-5 h-5" /> },
  ];

  const stats = [
    { value: '100', label: 'Awards', icon: <Award className="w-8 h-8" /> },
    { value: '1,200', label: 'Complete Projects', icon: <Briefcase className="w-8 h-8" /> },
    { value: '1,200', label: 'Happy Customers', icon: <User className="w-8 h-8" /> },
    { value: '500', label: 'Cups of coffee', icon: <Coffee className="w-8 h-8" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-black/80 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-5 text-white">
            <div className="font-bold text-xl text-white-500">CLARK</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'resume', 'skills', 'projects', 'blog', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm font-medium capitalize transition-colors ${
                    activeSection === item
                      ? 'text-yellow-600 border-b-2 border-yellow-600 pb-1'
                      : 'text-white-600 hover:text-yellow-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {['home', 'about', 'resume', 'skills', 'projects', 'blog', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium capitalize ${
                      activeSection === item
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Exact PDF Layout */}
      <section id="home" className="pt-20 md:pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 items-center min-h-[80vh]">
            {/* Left Column - Text Content */}
            <div className="md:col-span-5 space-y-6">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-bold text-white-900">
                  I'm <span className="text-yellow-600">Clark Thompson</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-white-600 font-medium">
                  A Freelance Web Designer
                </h2>
              </div>
              
              {/* Small Image (115, 278, 277, 309) */}
      
              
              <p className="text-white-500 text-sm leading-relaxed">
                A small river named Duden flows by their place and supplies it with the necessary regeliaia.
              </p>
            </div>

            {/* Center Column - Large Image */}
            <div className="md:col-span-7 relative">
              {/* Large Main Image (475, 100, 824, 423) */}
              <div className="h-[423px] w-full md:w-[349px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl">
                <img src="./images/about.jpg" alt="" />
              </div>
              
              
              
          
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-16 bg-black-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white-900 mb-4">About Me</h2>
            <p className="text-white-500 max-w-2xl mx-auto">
              A small river named Duden flows by their place and supplies it with the necessary regeliaia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Personal Info */}
            <div className="md:col-span-2 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm text-white-500">Name</p>
                  <p className="font-medium text-white-900">Clark Thompson</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white-500">Date of birth</p>
                  <p className="font-medium text-white-900">January 01, 1987</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white-500">Address</p>
                  <p className="font-medium text-white-900">San Francisco CA 97987 USA</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white-500">Zip code</p>
                  <p className="font-medium text-white-900">1000</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white-500">Email</p>
                  <p className="font-medium text-white-900">clarkthomp@gmail.com</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white-500">Phone</p>
                  <p className="font-medium text-white-900">+1-2234-5678-9-0</p>
                </div>
              </div>
            </div>

            {/* Project Stats & CV */}
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-yellow-600 mb-2">120</div>
                <p className="text-white-600">Project complete</p>
              </div>
              <button className="w-full bg-yellow-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                DOWNLOAD CV
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white-900 mb-4">Resume</h2>
            <p className="text-white-500 max-w-3xl mx-auto text-sm leading-relaxed">
              A small river named Duden flows by their place and supplies it with the necessary regeliaia. 
              It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
            </p>
          </div>
          
          <div className="bg-black-50 to-blue-50 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Experience */}
              <div>
                <h3 className="text-xl font-bold text-white-900 mb-6 pb-3 border-b">Experience</h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="border-l-2 border-yellow-500 pl-4">
                      <div className="text-sm text-white-600 mb-1">2019 - Present</div>
                      <h4 className="font-medium text-white-900">Senior Web Designer</h4>
                      <p className="text-sm text-white-500 mt-1">Creative Agency</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Education */}
              <div>
                <h3 className="text-xl font-bold text-white-900 mb-6 pb-3 border-b">Education</h3>
                <div className="space-y-6">
                  {[1, 2].map((item) => (
                    <div key={item} className="border-l-2 border-green-500 pl-4">
                      <div className="text-sm text-white-600 mb-1">2014 - 2016</div>
                      <h4 className="font-medium text-white-900">Master's Degree in Design</h4>
                      <p className="text-sm text-white-500 mt-1">University of California</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-black-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white-900 mb-4">My Skills</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
            </p>
          </div>
          
          {/* Full-width Image (113, 0, 881, 217) */}
          <div className="h-48 w-full bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl mb-12"></div>
          
          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {skill.icon}
                    <span className="font-medium text-white-900">{skill.name}</span>
                  </div>
                  <span className="text-sm font-medium text-white-600">{skill.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-600 rounded-full transition-all duration-500"
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Second Image (111, 451, 883, 572) */}
          <div className="h-40 w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl mt-12"></div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white-900 mb-4">Our Projects</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((project) => (
              <div key={project} className="group cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-4 group-hover:shadow-lg transition-shadow duration-300"><img src="./images/project-6.jpg" alt="project-6" /></div>
                <h3 className="font-medium text-white-900">Project {project}</h3>
                <p className="text-sm text-white-500">Web Design</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 bg-black-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white-900 mb-4">Our Blog</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Large Image (112, 24, 881, 343) */}
            <div className="h-80 w-full bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl"><img src="./images/about.jpg" alt="" /></div>
            
            {/* Right Column - Blog Posts */}
            <div className="space-y-8">
              {[1, 2, 3].map((post) => (
                <div key={post} className="bg-black p-6 rounded-xl shadow-sm">
                  <div className="flex items-center justify-center gap-4 text-sm text-yellow-500 mb-4">
                    <span>JUNE 21, 2019</span>
                    <span>•</span>
                    <span>ADMIN</span>
                    <span>•</span>
                    <span>3</span>
                  </div>
                  <h3 className="text-xl font-bold text-white-900 mb-3 text-center">
                    Why Lead Generation is Key for Business Growth
                  </h3>
                  <p className="text-gray-500 text-sm text-center">
                    A small river named Duden flows by their place and supplies it with the necessary regeliaia.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="text-4xl font-bold text-yellow-600">{stat.value}</div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <p>2023 Fake St. Mountain View, San Francisco, California, USA</p>
            <p>+2 392 3929 210</p>
            <p>info@yourdomain.com</p>
          </div>
          
          {/* Quick Navigation */}
          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="flex flex-wrap justify-center gap-6">
              {['Home', 'About', 'Resume', 'Skills', 'Projects', 'Blog', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Clark Thompson. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;