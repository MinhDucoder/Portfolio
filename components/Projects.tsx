import React from 'react';
import { Github, ExternalLink, Folder, ArrowRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Smart Room Rental Platform",
    type: "Personal",
    description: "Hệ thống tìm kiếm phòng trọ thông minh với hơn 500+ tin đăng, tích hợp chat realtime và gợi ý cá nhân hóa.",
    techStack: ["Node.js", "MongoDB", "Redis", "Meilisearch", "Socket.io"],
    features: [
      "Tối ưu API nhanh hơn 40% với Redis Caching",
      "Tìm kiếm <100ms với Meilisearch",
      "Chat realtime & thông báo (Socket.io)",
      "Cron Jobs tự động cập nhật trạng thái tin"
    ],
    repoLink: "https://github.com/MinhDucoder",
    demoLink: "#"
  },
  {
    id: 2,
    title: "Course Sharing Platform",
    type: "Personal",
    description: "Nền tảng chia sẻ khóa học trực tuyến với kiến trúc Clean Code, bảo mật và khả năng bảo trì cao.",
    techStack: ["Node.js", "Express", "MongoDB", "JWT"],
    features: [
      "RESTful APIs với JWT Authentication",
      "Thiết kế Schema Database tối ưu",
      "Module Middleware tái sử dụng",
      "Áp dụng Clean Code Principles"
    ],
    repoLink: "https://github.com/MinhDucoder",
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Dự Án Tiêu Biểu</h2>
            <p className="text-slate-400">Các dự án thực tế áp dụng công nghệ caching, search engine và realtime.</p>
          </div>
          <a href="https://github.com/MinhDucoder" target="_blank" rel="noreferrer" className="text-primary hover:text-white flex items-center gap-1 text-sm font-medium transition-colors">
            Xem GitHub của tôi <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700 hover:border-primary transition-all hover:shadow-xl hover:shadow-primary/10 flex flex-col h-full">
              {/* Card Header */}
              <div className="p-6 border-b border-slate-800 flex items-start justify-between">
                <div className="p-3 bg-slate-800 rounded-lg text-primary">
                  <Folder size={24} />
                </div>
                <div className="flex gap-3">
                  {project.repoLink && (
                    <a href={project.repoLink} className="text-slate-400 hover:text-white transition-colors" title="View Code">
                      <Github size={20} />
                    </a>
                  )}
                  {project.demoLink && (
                    <a href={project.demoLink} className="text-slate-400 hover:text-white transition-colors" title="View Demo">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <span className="text-xs font-mono text-accent mb-4 inline-block">{project.type} Project</span>
                <p className="text-slate-400 text-sm mb-6 flex-1">
                  {project.description}
                </p>

                <div className="mb-6 bg-slate-800/50 p-4 rounded-lg">
                   <p className="text-slate-500 text-xs font-semibold mb-2 uppercase tracking-wider">Key Features</p>
                   <ul className="text-slate-300 text-sm space-y-1.5 list-none">
                      {project.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">▹</span>
                          {f}
                        </li>
                      ))}
                   </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-300">
                      {tech}
                    </span>
                  ))}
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