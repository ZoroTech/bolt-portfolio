import React from 'react';
import { Code, Brain, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate software developer with a deep interest in artificial intelligence, 
              computer vision, and web technologies. My journey in tech has led me to work on 
              diverse projects ranging from safety monitoring systems to interactive web applications.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              With expertise in Python, JavaScript, and modern frameworks, I enjoy tackling 
              complex problems and transforming ideas into innovative digital solutions. 
              I'm always eager to learn new technologies and contribute to meaningful projects.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
                <Code className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">Clean Code</h3>
                <p className="text-gray-400 text-sm">Writing maintainable and efficient code</p>
              </div>
              
              <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
                <Brain className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">AI & ML</h3>
                <p className="text-gray-400 text-sm">Building intelligent applications</p>
              </div>
              
              <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-green-500/50 transition-all duration-300">
                <Zap className="w-8 h-8 text-green-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">Innovation</h3>
                <p className="text-gray-400 text-sm">Creating cutting-edge solutions</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-gray-700/50 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 mx-auto">
                  MS
                </div>
                <h3 className="text-2xl font-bold text-white">Mohammad Sayed</h3>
                <p className="text-gray-400">Software Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;