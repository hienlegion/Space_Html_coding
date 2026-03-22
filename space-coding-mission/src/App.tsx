/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Rocket, Terminal, Eye, Sparkles, Trophy, Info, Languages } from 'lucide-react';

type Language = 'vi' | 'en' | 'ko';

const translations = {
  vi: {
    title: "Space Coding Mission",
    robotInitial: "Chào phi hành gia nhí! Hãy bắt đầu nhiệm vụ bằng cách tạo một Tiêu đề (h1) nhé!",
    robotH1Found: "Làm tốt lắm! Bạn đã tạo được Tiêu đề! 🚀",
    robotPFound: "Tuyệt vời! Đoạn văn đã xuất hiện! Bạn thật là một phù thủy code! ✨",
    robotComplete: "Nhiệm vụ hoàn thành! Bạn đã nắm vững các câu thần chú cơ bản! 🌌",
    panelEditor: "Bảng điều khiển Code",
    panelPreview: "Màn hình Vũ trụ",
    panelHandbook: "Sổ tay hướng dẫn",
    handbookH1Title: "TIÊU ĐỀ LỚN",
    handbookH1Desc: "Dùng để làm tên bài hoặc mục lớn.",
    handbookPTitle: "Đoạn văn bản bình thường.",
    handbookPDesc: "Dùng để viết nội dung chi tiết.",
    footerHtmlTitle: "HTML là gì?",
    footerHtmlDesc: "Nó là \"bộ xương\" của trang web. Không có nó, trang web sẽ không có hình dáng!",
    footerH1Title: "Thẻ H1",
    footerH1Desc: "Dùng cho \"Tiêu đề lớn nhất\". Hãy thử: <h1>Chào Thế Giới!</h1>",
    footerPTitle: "Thẻ P",
    footerPDesc: "Dùng cho \"Đoạn văn bản\". Hãy thử: <p>Đây là một đoạn văn.</p>",
    editorPlaceholder: "<!-- Gõ code của bạn ở đây! -->",
    previewWaiting: "Đang chờ lệnh từ trạm điều khiển...",
    statusH1: "Thẻ H1",
    statusP: "Thẻ P"
  },
  en: {
    title: "Space Coding Mission",
    robotInitial: "Hello young astronaut! Start your mission by creating a Heading (h1)!",
    robotH1Found: "Well done! You created a Heading! 🚀",
    robotPFound: "Great! A paragraph appeared! You're a code wizard! ✨",
    robotComplete: "Mission complete! You've mastered the basic spells! 🌌",
    panelEditor: "Code Control Panel",
    panelPreview: "Cosmic Screen",
    panelHandbook: "Handbook",
    handbookH1Title: "LARGE HEADING",
    handbookH1Desc: "Used for titles or main sections.",
    handbookPTitle: "Normal paragraph text.",
    handbookPDesc: "Used for detailed content.",
    footerHtmlTitle: "What is HTML?",
    footerHtmlDesc: "It's the \"skeleton\" of a website. Without it, the site has no shape!",
    footerH1Title: "H1 Tag",
    footerH1Desc: "Used for the \"Largest Heading\". Try: <h1>Hello World!</h1>",
    footerPTitle: "P Tag",
    footerPDesc: "Used for \"Paragraph text\". Try: <p>This is a paragraph.</p>",
    editorPlaceholder: "<!-- Type your code here! -->",
    previewWaiting: "Waiting for commands from control station...",
    statusH1: "H1 Tag",
    statusP: "P Tag"
  },
  ko: {
    title: "우주 코딩 미션",
    robotInitial: "안녕, 꼬마 우주 비행사! 제목(h1)을 만들어 미션을 시작해봐!",
    robotH1Found: "잘했어! 제목을 만들었구나! 🚀",
    robotPFound: "대단해! 문단이 나타났어! 넌 코딩 마법사야! ✨",
    robotComplete: "미션 완료! 기초 마법을 모두 익혔어! 🌌",
    panelEditor: "코드 제어판",
    panelPreview: "우주 화면",
    panelHandbook: "핸드북",
    handbookH1Title: "큰 제목",
    handbookH1Desc: "제목이나 주요 섹션에 사용됩니다.",
    handbookPTitle: "일반 본문 텍스트.",
    handbookPDesc: "상세 내용을 작성할 때 사용됩니다.",
    footerHtmlTitle: "HTML이란?",
    footerHtmlDesc: "웹사이트의 \"뼈대\"입니다. 이게 없으면 웹사이트는 형태가 없어요!",
    footerH1Title: "H1 태그",
    footerH1Desc: "\"가장 큰 제목\"에 사용됩니다. 시도해 보세요: <h1>안녕 세상아!</h1>",
    footerPTitle: "P 태그",
    footerPDesc: "\"본문 텍스트\"에 사용됩니다. 시도해 보세요: <p>이것은 문단입니다.</p>",
    editorPlaceholder: "<!-- 여기에 코드를 입력하세요! -->",
    previewWaiting: "제어 스테이션의 명령을 기다리는 중...",
    statusH1: "H1 태그",
    statusP: "P 태그"
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const t = translations[lang];

  const [code, setCode] = useState<string>(`${t.editorPlaceholder}\n`);
  const [message, setMessage] = useState<string>(t.robotInitial);
  const [h1Found, setH1Found] = useState(false);
  const [pFound, setPFound] = useState(false);
  const [robotMood, setRobotMood] = useState('🤖');

  // Update editor placeholder when language changes if it hasn't been edited much
  useEffect(() => {
    if (code.trim() === translations.vi.editorPlaceholder || 
        code.trim() === translations.en.editorPlaceholder || 
        code.trim() === translations.ko.editorPlaceholder) {
      setCode(`${t.editorPlaceholder}\n`);
    }
    
    // Update robot message based on current progress and language
    if (h1Found && pFound) {
      setMessage(t.robotComplete);
    } else if (pFound) {
      setMessage(t.robotPFound);
    } else if (h1Found) {
      setMessage(t.robotH1Found);
    } else {
      setMessage(t.robotInitial);
    }
  }, [lang]);

  // Check for HTML tags in real-time
  useEffect(() => {
    const hasH1 = /<h1>.*<\/h1>/i.test(code);
    const hasP = /<p>.*<\/p>/i.test(code);

    if (hasH1 && !h1Found) {
      setH1Found(true);
      setMessage(t.robotH1Found);
      setRobotMood('🤩');
      triggerConfetti();
    }

    if (hasP && !pFound) {
      setPFound(true);
      setMessage(t.robotPFound);
      setRobotMood('🥳');
      triggerConfetti();
    }

    if (hasH1 && hasP) {
      setMessage(t.robotComplete);
      setRobotMood('👑');
    }
  }, [code, h1Found, pFound, t]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#06b6d4', '#22c55e']
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500/30 overflow-hidden relative">
      {/* Background Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random()
            }}
          />
        ))}
      </div>

      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-lg">
        <Languages size={16} className="ml-2 text-slate-400" />
        {(['vi', 'en', 'ko'] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              lang === l 
                ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Header / Robot Guide */}
      <header className="relative z-10 pt-8 pb-4 px-6 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="text-6xl mb-4 cursor-default"
        >
          {robotMood}
        </motion.div>
        
        <motion.div 
          key={lang}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 max-w-2xl text-center shadow-xl shadow-purple-500/10"
        >
          <p className="text-lg font-medium text-purple-300 italic">
            "{message}"
          </p>
        </motion.div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 h-[calc(100vh-220px)]">
        {/* Left: Code Editor & Handbook */}
        <section className="flex flex-col h-full gap-4">
          {/* Handbook / Sổ tay hướng dẫn */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-purple-500/20 p-1.5 rounded-lg">
                <Trophy size={16} className="text-purple-400" />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-purple-300">{t.panelHandbook}</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <code className="text-[10px] text-cyan-400 bg-slate-900/50 px-2 py-1 rounded w-fit">
                  &lt;h1&gt; ... &lt;/h1&gt;
                </code>
                <div className="text-xl font-black text-white leading-tight">{t.handbookH1Title}</div>
                <p className="text-[10px] text-slate-400 italic">{t.handbookH1Desc}</p>
              </div>
              
              <div className="flex flex-col gap-1">
                <code className="text-[10px] text-cyan-400 bg-slate-900/50 px-2 py-1 rounded w-fit">
                  &lt;p&gt; ... &lt;/p&gt;
                </code>
                <div className="text-sm text-slate-200">{t.handbookPTitle}</div>
                <p className="text-[10px] text-slate-400 italic">{t.handbookPDesc}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col flex-1">
            <div className="flex items-center gap-2 mb-2 px-2">
              <Terminal size={18} className="text-cyan-400" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-cyan-400">{t.panelEditor}</h2>
            </div>
            <div className="flex-1 bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-xl overflow-hidden flex flex-col shadow-2xl shadow-cyan-500/5">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 p-6 font-mono text-sm bg-transparent outline-none resize-none text-cyan-50 caret-cyan-400"
                spellCheck={false}
              />
              <div className="bg-slate-800/50 p-3 border-t border-cyan-500/20 flex gap-4 text-[10px] uppercase tracking-tighter text-slate-400">
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${h1Found ? 'bg-lime-400' : 'bg-slate-600'}`} />
                  {t.statusH1}
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${pFound ? 'bg-lime-400' : 'bg-slate-600'}`} />
                  {t.statusP}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Preview */}
        <section className="flex flex-col h-full">
          <div className="flex items-center gap-2 mb-2 px-2">
            <Eye size={18} className="text-purple-400" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-purple-400">{t.panelPreview}</h2>
          </div>
          <div className="flex-1 bg-white rounded-xl overflow-auto p-8 shadow-2xl shadow-purple-500/10">
            <div 
              className="prose prose-slate max-w-none preview-content"
              dangerouslySetInnerHTML={{ __html: code }}
            />
            {(code.trim() === translations.vi.editorPlaceholder || 
              code.trim() === translations.en.editorPlaceholder || 
              code.trim() === translations.ko.editorPlaceholder) && (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-50">
                <Rocket size={48} className="mb-4 animate-bounce" />
                <p>{t.previewWaiting}</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer Info */}
      <footer className="relative z-10 px-6 pb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-start gap-3">
          <Sparkles className="text-yellow-400 shrink-0" size={20} />
          <div>
            <h3 className="text-xs font-bold text-yellow-400 uppercase mb-1">{t.footerHtmlTitle}</h3>
            <p className="text-xs text-slate-300">{t.footerHtmlDesc}</p>
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-start gap-3">
          <Info className="text-cyan-400 shrink-0" size={20} />
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase mb-1">{t.footerH1Title}</h3>
            <p className="text-xs text-slate-300">{t.footerH1Desc}</p>
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-start gap-3">
          <Trophy className="text-purple-400 shrink-0" size={20} />
          <div>
            <h3 className="text-xs font-bold text-purple-400 uppercase mb-1">{t.footerPTitle}</h3>
            <p className="text-xs text-slate-300">{t.footerPDesc}</p>
          </div>
        </div>
      </footer>

      <style>{`
        .preview-content h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 1rem;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 0.5rem;
        }
        .preview-content p {
          font-size: 1.125rem;
          line-height: 1.6;
          color: #475569;
        }
      `}</style>
    </div>
  );
}
