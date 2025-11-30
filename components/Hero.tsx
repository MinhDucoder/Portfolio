import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-primary text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Seeking Internship
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Nguyen <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Minh Duc
              </span>
            </h1>
            
            <p className="text-slate-400 text-lg lg:text-xl max-w-lg leading-relaxed">
              <strong>NodeJS Backend Developer</strong>.<br/>
              Sinh viên năm cuối CNTT chuyên về backend với Node.js, Express.js & MongoDB. Có kinh nghiệm xây dựng RESTful APIs, tối ưu hóa truy vấn và caching với Redis.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="group flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25">
                Xem Dự Án
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-4 px-4">
                <a href="https://github.com/MinhDucoder" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors"><Github size={24} /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={24} /></a>
                <a href="mailto:minhducnguyen2k4th@gmail.com" className="text-slate-400 hover:text-white transition-colors"><Mail size={24} /></a>
                {/* Zalo Button */}
                <a 
                  href="https://zalo.me/0984541419" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
                >
                  Zalo
                </a>
              </div>
            </div>
          </div>

          {/* Code/Terminal Visual */}
          <div className="relative">
            <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-900 border-b border-slate-700">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 text-xs text-slate-500 font-mono">portfolio.ts</span>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed">
                  <code className="text-slate-300">
                    <span className="text-purple-400">const</span> developer = {'{'}{'\n'}
                    {'  '}name: <span className="text-green-400">'Nguyen Minh Duc'</span>,{'\n'}
                    {'  '}role: <span className="text-green-400">'Backend Developer'</span>,{'\n'}
                    {'  '}skills: [<span className="text-green-400">'NodeJS'</span>, <span className="text-green-400">'Express'</span>, <span className="text-green-400">'Redis'</span>],{'\n'}
                    {'  '}database: [<span className="text-green-400">'MongoDB'</span>, <span className="text-green-400">'MySQL'</span>],{'\n'}
                    {'  '}goals: [<span className="text-green-400">'Scalable SaaS'</span>, <span className="text-green-400">'Clean Code'</span>]{'\n'}
                    {'}'};<br/>
                    {'\n'}
                    <span className="text-purple-400">async function</span> <span className="text-blue-400">hire</span>(candidate) {'{'}{'\n'}
                    {'  '}if (candidate.hasPassion && candidate.isHardWorking) {'{'}{'\n'}
                    {'    '}return <span className="text-green-400">'Let\'s grow together!'</span>;{'\n'}
                    {'  '}{'}'}
                    {'\n'}{'}'}
                    
                  </code>
                </pre>
              </div>
            </div>
            {/* Decorative decorative blob behind terminal */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-500/20 blur-3xl rounded-full"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;