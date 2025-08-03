import React from 'react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90, category: "programming" },
        { name: "JavaScript", level: 85, category: "programming" },
        { name: "TypeScript", level: 80, category: "programming" },
        { name: "HTML/CSS", level: 85, category: "programming" }
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React.js", level: 85, category: "framework" },
        { name: "Node.js", level: 75, category: "framework" },
        { name: "TensorFlow", level: 70, category: "framework" },
        { name: "OpenCV", level: 80, category: "framework" }
      ]
    },
    {
      title: "Technologies & Tools",
      skills: [
        { name: "Machine Learning", level: 85, category: "tech" },
        { name: "Computer Vision", level: 90, category: "tech" },
        { name: "Natural Language Processing", level: 75, category: "tech" },
        { name: "Web Development", level: 85, category: "tech" }
      ]
    }
  ];

  const getGradient = (category: string) => {
    switch (category) {
      case "programming":
        return "from-blue-500 to-cyan-500";
      case "framework":
        return "from-purple-500 to-pink-500";
      case "tech":
        return "from-green-500 to-teal-500";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Skills</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Here's an overview of my technical expertise and proficiency levels across different technologies.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-gray-600/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white mb-8 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                      <span className="text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${getGradient(skill.category)} rounded-full transition-all duration-1000 ease-out transform origin-left`}
                        style={{ 
                          width: `${skill.level}%`,
                          animation: `skillBar${skillIndex} 1.5s ease-out forwards`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;