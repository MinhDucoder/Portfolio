import React from 'react';
import { GraduationCap, Trophy, Target } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Học Vấn & Thành Tựu</h2>
        
        <div className="relative border-l border-slate-700 ml-3 md:ml-6 space-y-12">
          
          {/* Education */}
          <div className="relative pl-8 md:pl-12">
            <span className="absolute -left-[13px] top-0 bg-slate-900 border-2 border-primary text-primary rounded-full p-1.5">
              <GraduationCap size={16} />
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-bold text-white">Đại học Giao Thông Vận Tải (UTC)</h3>
              <span className="text-sm font-mono text-slate-400">2022 - Hiện tại</span>
            </div>
            <p className="text-accent text-sm font-medium mb-2">Kỹ sư Công nghệ thông tin</p>
            <p className="text-slate-400 text-sm">
              Các môn tiêu biểu: Hệ quản trị Cơ sở dữ liệu, Phát triển Web, Kỹ thuật phần mềm.
            </p>
          </div>

          {/* Achievements */}
          <div className="relative pl-8 md:pl-12">
             <span className="absolute -left-[13px] top-0 bg-slate-900 border-2 border-yellow-500 text-yellow-500 rounded-full p-1.5">
              <Trophy size={16} />
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-bold text-white">Thành Tựu & Hoạt Động</h3>
            </div>
            <ul className="text-slate-400 text-sm space-y-3 mt-2">
              <li className="flex gap-2">
                <span className="text-yellow-500">•</span>
                <span>Giải quyết <strong>200+ bài tập</strong> thuật toán trên LaptrinhOnline.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-500">•</span>
                <span>Hoàn thành <strong>LeetCode 75</strong> - Nâng cao tư duy cấu trúc dữ liệu và giải thuật.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-500">•</span>
                <span>Thành viên CLB SFIT: Tham gia workshops backend và mentoring cho thành viên mới.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-500">•</span>
                <span>Tham gia kỳ thi Olympic Tin học UTC.</span>
              </li>
            </ul>
          </div>

          {/* Career Goals */}
          <div className="relative pl-8 md:pl-12">
             <span className="absolute -left-[13px] top-0 bg-slate-900 border-2 border-green-500 text-green-500 rounded-full p-1.5">
              <Target size={16} />
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-bold text-white">Mục Tiêu Nghề Nghiệp</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-2">
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="text-green-400 font-semibold text-sm mb-1">Ngắn hạn</h4>
                    <p className="text-slate-400 text-xs">Thành thạo NodeJS thông qua các dự án thực tế, xử lý vấn đề khách hàng và nâng cao kỹ năng làm việc nhóm.</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="text-primary font-semibold text-sm mb-1">Dài hạn (3 năm)</h4>
                    <p className="text-slate-400 text-xs">Trở thành Senior Backend Developer, chuyên sâu về xây dựng các hệ thống SaaS quy mô lớn (Scalable Systems).</p>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;