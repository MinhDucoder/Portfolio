import React from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Liên Hệ</h2>
        <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
          Tôi đang tìm kiếm cơ hội thực tập Node.js. Rất mong được trao đổi thêm với quý công ty qua Zalo hoặc Email.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {/* Email */}
          <div className="flex flex-col items-center group bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-primary transition-all">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <Mail size={24} />
            </div>
            <h3 className="text-white font-medium mb-2">Email</h3>
            <span className="text-slate-400 text-sm font-mono">
              minhduc***@gmail.com
            </span>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center group bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-primary transition-all">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <Phone size={24} />
            </div>
            <h3 className="text-white font-medium mb-2">Điện Thoại</h3>
            <span className="text-slate-400 text-sm font-mono">
              (+84) 984 *** 419
            </span>
          </div>

          {/* Zalo */}
          <a href="https://zalo.me/0984541419" target="_blank" rel="noreferrer" className="flex flex-col items-center group bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition-all cursor-pointer">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-500 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <MessageCircle size={24} />
            </div>
            <h3 className="text-white font-medium mb-2">Zalo</h3>
            <span className="text-blue-400 text-sm font-medium">
              Chat qua Zalo
            </span>
          </a>

          {/* Location */}
          <div className="flex flex-col items-center group bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-primary transition-all">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <MapPin size={24} />
            </div>
            <h3 className="text-white font-medium mb-2">Địa Chỉ</h3>
            <span className="text-slate-400 text-sm">
              Đống Đa, Hà Nội
            </span>
          </div>
        </div>

        <footer className="text-slate-600 text-sm border-t border-slate-800 pt-8">
          <p>© {new Date().getFullYear()} Nguyen Minh Duc. Built with React, Tailwind & Gemini API.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;