import React from 'react';
import { ExternalLink, Github, Shield, Bot, Newspaper, BarChart3 } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  icon: React.ReactNode;
  gradient: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "Helmet Detection System",
      description: "A desktop application for safety monitoring that detects riders, helmets, and performs license plate recognition using computer vision and OCR technology.",
      technologies: ["Computer Vision", "OCR", "Python", "Deep Learning"],
      icon: <Shield className="w-8 h-8" />,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "AI Chatbot",
      description: "A personalized website chatbot built with JavaScript, providing interactive user assistance and dynamic responses using natural language processing.",
      technologies: ["JavaScript", "Natural Language Processing", "AI"],
      icon: <Bot className="w-8 h-8" />,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Online News Website",
      description: "A dynamic news platform built with Python, featuring real-time updates and personalized content delivery for enhanced user experience.",
      technologies: ["Python", "Web Development", "Content Management"],
      icon: <Newspaper className="w-8 h-8" />,
      gradient: "from-green-500 to-teal-500"
    },
    {
      title: "DataStructure Visualiser",
      description: "Interactive graphical representation of all data structures with smooth animations for element modifications, built with React.js for educational purposes.",
      technologies: ["React.js", "Data Structures", "Animation", "Visualization"],
      icon: <BarChart3 className="w-8 h-8" />,
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Projects</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in various technologies and domains.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-gray-600/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${project.gradient} text-white mb-6`}>
                  {project.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-sm bg-gray-800/80 text-gray-300 rounded-full border border-gray-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-sm font-medium">
                    <ExternalLink size={16} />
                    Live Demo
                  </button>
                  
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800/50 hover:border-gray-500 transition-all duration-300 text-sm font-medium">
                    <Github size={16} />
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;