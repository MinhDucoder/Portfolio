import React from 'react';
import { Server, Database, Wrench, Code } from 'lucide-react';
import { SkillCategory } from '../types';

const skillsData: SkillCategory[] = [
  {
    category: "Languages & Core",
    icon: <Code className="text-accent" />,
    items: ["JavaScript", "TypeScript", "Node.js (Core)", "HTML/CSS", "React (Basic)"]
  },
  {
    category: "Backend Frameworks",
    icon: <Server className="text-primary" />,
    items: ["Express.js", "RESTful API", "GraphQL", "Socket.io", "Clean Architecture"]
  },
  {
    category: "Databases",
    icon: <Database className="text-green-400" />,
    items: ["MongoDB", "MySQL", "Redis (Caching)", "Database Optimization"]
  },
  {
    category: "Tools & DevOps",
    icon: <Wrench className="text-orange-400" />,
    items: ["Git & GitHub", "Docker", "Postman", "Meilisearch (Search Engine)"]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Kỹ Năng Chuyên Môn</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Tập trung vào Node.js, tối ưu hóa Database và xây dựng hệ thống có khả năng mở rộng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((skill, index) => (
            <div key={index} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-primary/50 transition-colors group">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-slate-900 rounded-lg group-hover:bg-slate-700 transition-colors">
                  {skill.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{skill.category}</h3>
              </div>
              <ul className="space-y-3">
                {skill.items.map((item, idx) => (
                  <li key={idx} className="flex items-center text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;