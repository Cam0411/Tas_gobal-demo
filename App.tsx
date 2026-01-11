
import React, { useState, useEffect } from 'react';
import Logo from './components/Logo';
import Button from './components/Button';
import ProblemCard from './components/ProblemCard';
import CountdownTimer from './components/CountdownTimer';
import CheckoutModal from './components/CheckoutModal';
import { CourseSession } from './types';

const PROBLEMS = [
  "Dùng AI mỗi ngày nhưng kết quả không đúng ý, sai tone mood, nội dung AI đọc cũng biết đó là AI làm.",
  "Nội dung được tạo ra từ sự chắp vá và cứng nhắc, na ná nhau không có gì đặc biệt và không chạm đúng Insight.",
  "Làm content mỗi ngày nhưng đang không có một chiến lược tổng, Big Idea và Key Message dẫn đường.",
  "Chưa tối ưu được thời gian sản xuất, và luôn thiếu content mới để A/B testing liên tục.",
  "Không biết cách mở rộng, tái chế content nhiều góc nhìn, định dạng khác bằng AI chuyên nghiệp.",
  "Chưa biết cách đánh giá chất lượng Content AI, và quy trình làm việc với AI sao cho tối ưu nhất."
];

const CURRICULUM: CourseSession[] = [
  {
    id: 1,
    title: "BUỔI 1: NỀN TẢNG VỀ AI VÀ NGHIÊN CỨU CONTENT CHUYÊN SÂU",
    subtitle: "Xây dựng tư duy gốc rễ và thấu hiểu khách hàng mục tiêu",
    date: "04/01/2026",
    time: "19:30 - 22:00",
    icon: "🧠",
    parts: [
      { title: "PHẦN 1: TƯ DUY NỀN TẢNG", items: ["Phân tích sai lầm 'Garbage In, Garbage Out'", "Giới thiệu mô hình 'AI-Human Hybrid'", "Cách Set-up AI và tư duy prompt đúng"] },
      { title: "PHẦN 2: PHÂN TÍCH THỊ TRƯỜNG", items: ["Phân tích đối thủ tìm Content Gap", "Phân tích xu hướng tìm chủ đề hot"] },
      { title: "PHẦN 3: CHÂN DUNG KHÁCH HÀNG", items: ["Xây dựng Persona chi tiết", "Đào sâu Insight bằng AI", "Vẽ bản đồ hành trình & điểm chạm"] }
    ]
  },
  {
    id: 2,
    title: "BUỔI 2: LẬP KẾ HOẠCH VÀ XÂY DỰNG KIẾN TRÚC NỘI DUNG",
    subtitle: "Thiết kế chiến lược content đa kênh vững chắc",
    date: "07/01/2026",
    time: "19:30 - 22:00",
    icon: "🏗️",
    parts: [
      { title: "PHẦN 1: TỪ KH MKT ĐẾN KH HÀNH ĐỘNG", items: ["'Dịch' mục tiêu MKT sang Content Plan", "Xây dựng Big Idea và Key Message"] },
      { title: "PHẦN 2: PHỄU & TRỤ CỘT CONTENT", items: ["Phễu nội dung 3 tầng (TOFU, MOFU, BOFU)", "Xác định Trụ cột & Brainstorming Idea"] },
      { title: "PHẦN 3: LÊN LỊCH & PHÂN PHỐI", items: ["Xây dựng Content Calendar hoàn chỉnh", "Tối ưu hóa đa kênh & Biến tấu chủ đề"] }
    ]
  },
  {
    id: 3,
    title: "BUỔI 3: SẢN XUẤT NỘI DUNG ĐA ĐỊNH DẠNG & NỀN TẢNG",
    subtitle: "Thực thi sản xuất Content cực nhanh với công cụ AI tối tân",
    date: "11/01/2026",
    time: "19:30 - 22:00",
    icon: "🎬",
    parts: [
      { title: "PHẦN 1: TƯ DUY SẢN XUẤT", items: ["Biến 1 ý tưởng thành 10 định dạng", "Quy trình AI + Người tối ưu"] },
      { title: "PHẦN 2: CONTENT TEXT & HÌNH ẢNH", items: ["Prompt viết Social, Blog SEO", "Tạo ảnh minh họa (Midjourney, DALL-E)"] },
      { title: "PHẦN 3: VIDEO AI & ĐA KÊNH", items: ["Kịch bản video ngắn (TikTok/Reels)", "Tạo Storyboard, góc quay, âm thanh"] }
    ]
  }
];

const App: React.FC = () => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen grid-bg selection:bg-[#ff003c] selection:text-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#0a0b10]/90 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-gray-400">
              <button onClick={() => scrollToSection('curriculum')} className="hover:text-white transition-colors">Chương trình</button>
              <button onClick={() => scrollToSection('problem')} className="hover:text-white transition-colors">Đối tượng</button>
            </nav>
            <Button 
              variant="primary" 
              className="text-xs md:text-sm px-6 py-2.5 uppercase tracking-widest hover:scale-105 active:scale-95" 
              animated 
              onClick={() => setIsCheckoutOpen(true)}
            >
              Đăng ký ngay
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6 overflow-hidden min-h-screen flex items-center">
        {/* Background Shapes */}
        <div className="hero-shape-1"></div>
        <div className="hero-shape-2"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="reveal-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-10 shadow-xl backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#ff003c] animate-pulse"></span>
              Khóa học mới nhất 2026
            </div>
          </div>
          
          <h1 className="reveal-up delay-1 text-6xl md:text-8xl lg:text-[10rem] font-black mb-8 tracking-tighter leading-[0.85] flex flex-col items-center">
            <span className="block opacity-90">AI CONTENT</span>
            <span className="text-glow-red italic dakhien-text mt-4">DÃ CHIẾN</span>
          </h1>
          
          <div className="reveal-up delay-2">
            <p className="text-xl md:text-3xl font-bold text-gray-200 max-w-4xl mx-auto mb-8 leading-tight tracking-tight px-4">
              Từ Tư Duy Chiến Lược Đến Thực Thi <span className="text-[#ff003c]">Content Marketing Toàn Diện</span>
            </p>
            
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
              Giúp bạn đi đúng, đi nhanh, đi xa hơn trong hành trình làm Content Marketing chuyên nghiệp với sức mạnh bứt phá của Trí Tuệ Nhân Tạo.
            </p>
          </div>

          <div className="reveal-up delay-3 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button 
              className="group w-full sm:w-auto text-lg px-12 py-6 rounded-2xl relative overflow-hidden transition-all hover:shadow-[0_0_50px_rgba(255,0,60,0.4)]" 
              onClick={() => setIsCheckoutOpen(true)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <div className="flex flex-col items-center leading-none">
                <span className="text-[10px] uppercase font-black opacity-60 mb-1.5 tracking-widest line-through">Gốc 2.000.000đ</span>
                <span className="text-2xl font-black">CHỈ CÒN 400.000đ</span>
              </div>
            </Button>
            <Button 
              variant="secondary" 
              className="w-full sm:w-auto text-lg px-12 py-6 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors"
              onClick={() => scrollToSection('problem')}
            >
              Tìm hiểu thêm
            </Button>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section id="problem" className="py-32 px-6 relative overflow-hidden">
         <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <span className="text-[#ff003c] font-black text-xs uppercase tracking-[0.4em] mb-4 block">Pain points</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 leading-[0.9] tracking-tighter">
              BẠN LÀM CONTENT MỖI NGÀY<br />
              <span className="text-gradient-red">NHƯNG LUÔN BỊ "MẮC KẸT"?</span>
            </h2>
            <div className="w-20 h-1 bg-[#ff003c] mx-auto rounded-full mt-8"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROBLEMS.map((p, idx) => (
              <ProblemCard key={idx} content={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-32 px-6 relative bg-[#0a0b10]">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#ff003c]/20 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-[#ff003c] font-black text-xs uppercase tracking-[0.4em] mb-4 block">Course Structure</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 tracking-tighter">
              LỘ TRÌNH <span className="text-gradient-red italic">DÃ CHIẾN</span>
            </h2>
            <p className="text-gray-500 font-bold text-xs uppercase tracking-[0.2em]">
              3 Buổi học trực tiếp qua Zoom • Có Record trọn đời
            </p>
          </div>

          <div className="space-y-12">
            {CURRICULUM.map((session) => (
              <div key={session.id} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#ff003c]/20 to-transparent rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-[#11131f] border border-white/5 rounded-[2rem] overflow-hidden transition-all duration-500">
                  <div className="p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-2xl bg-[#ff003c]/10 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform duration-500">
                        {session.icon}
                      </div>
                      <div>
                        <h4 className="text-2xl font-black text-white group-hover:text-[#ff003c] transition-colors mb-2">{session.title}</h4>
                        <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">{session.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                       <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/5 shadow-xl">
                        <span className="text-xs font-black text-[#ff003c] uppercase tracking-widest">Khai giảng</span>
                        <span className="text-sm font-bold text-gray-200">{session.date} | {session.time}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-10 grid md:grid-cols-3 gap-12 bg-gradient-to-b from-transparent to-black/20">
                    {session.parts.map((part, pIdx) => (
                      <div key={pIdx}>
                        <h5 className="text-[10px] font-black text-[#ff003c] uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                          <span className="w-6 h-px bg-[#ff003c]/40"></span>
                          {part.title}
                        </h5>
                        <ul className="space-y-4">
                          {part.items.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-3 text-[13px] text-gray-400 leading-relaxed hover:text-white transition-colors cursor-default">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#ff003c] mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(255,0,60,0.8)]"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-32 text-center reveal-up">
             <div className="inline-block p-1 rounded-3xl bg-gradient-to-r from-[#ff003c] via-[#ff4d7a] to-[#ff003c]">
                <Button 
                  className="text-2xl px-20 py-8 rounded-[1.4rem] bg-[#0a0b10] hover:bg-transparent transition-all duration-300" 
                  onClick={() => setIsCheckoutOpen(true)}
                >
                  <span className="font-black tracking-tight">NHẬN ƯU ĐÃI 80% NGAY</span>
                </Button>
             </div>
            <p className="mt-8 text-gray-500 text-sm font-medium italic">Chương trình khuyến mãi giới hạn cho 50 người đăng ký đầu tiên.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-32 pb-16 border-t border-white/5 relative bg-[#0a0b10] overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-red-600/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <Logo />
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="text-left max-w-sm">
              <h4 className="text-white font-black text-lg mb-4 uppercase tracking-widest">Học Viện TAS Global</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Tiên phong đào tạo ứng dụng AI trong Growth Marketing và Content Strategy. Cam kết đồng hành cùng học viên bứt phá thu nhập.
              </p>
            </div>
            <div className="h-20 w-px bg-white/5 hidden md:block"></div>
            <div className="text-left">
              <h4 className="text-white font-black text-lg mb-4 uppercase tracking-widest">Liên hệ</h4>
              <p className="text-gray-400 text-sm font-bold mb-2">Hotline: 0799 857 533</p>
              <p className="text-gray-400 text-sm font-bold">Email: academy@tasglobal.io</p>
            </div>
          </div>
          <div className="mt-20 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.5em]">
              © 2026 TAS GLOBAL ACADEMY. REVOLUTIONIZING CONTENT.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs font-bold">Điều khoản</a>
              <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs font-bold">Bảo mật</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Registration & Checkout Flow */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </div>
  );
};

export default App;
