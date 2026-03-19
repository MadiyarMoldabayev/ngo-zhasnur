'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* ───────── data ───────── */
const NAV_LINKS = [
  { id: 'hero', label: 'Главная' },
  { id: 'stats', label: 'Цифры' },
  { id: 'about', label: 'О нас' },
  { id: 'activities', label: 'Деятельность' },
  { id: 'help', label: 'Как помочь' },
  { id: 'contact', label: 'Контакты' },
];

const STATS = [
  { value: 200000, suffix: '+', label: 'Глухих людей в Казахстане', icon: '🤟' },
  { value: 600, suffix: '+', label: 'Глухих в Астане', icon: '🏫' },
  { value: 25, suffix: '', label: 'Учеников на курсах', icon: '🤝' },
  { value: 1, suffix: '', label: 'Социальный центр «Комек»', icon: '🌐' },
];

const ABOUT_CARDS = [
  {
    title: 'Миссия',
    icon: '🎯',
    text: 'Помощь молодёжи с нарушениями слуха в освоении ремесленных и творческих профессий, развитие предпринимательских навыков и содействие трудоустройству.',
  },
  {
    title: 'Проблема',
    icon: '🔭',
    text: 'Главная проблема глухих — трудоустройство. Нехватка коммуникации между слабослышащими и работодателями лишает их конкурентоспособности. Большинство имеют 3-ю группу инвалидности, что не позволяет претендовать на госжильё и льготы.',
  },
  {
    title: 'Ценности',
    icon: '💎',
    text: 'Инклюзивность, профессиональное развитие, самостоятельность и взаимопомощь — основы нашей работы. Заместитель председателя — Айгуль Булатова.',
  },
];

const TIMELINE = [
  {
    year: '📚',
    title: 'Курсы парикмахерского и маникюрного дела',
    desc: 'Обучение 25 учеников парикмахерскому и маникюрному мастерству — востребованным профессиям для самостоятельного заработка.',
    tag: 'Обучение',
  },
  {
    year: '🎨',
    title: 'Народные ремёсла',
    desc: 'Мастерские по войлоку, дереву, коже, пошиву обуви и швейному делу — сохранение традиций и развитие навыков.',
    tag: 'Ремёсла',
  },
  {
    year: '🏭',
    title: 'Социальный центр «Комек»',
    desc: 'Производственные мастерские, типография, мебельное производство, прачечная, салон красоты и кулинарные программы — всё для трудоустройства глухих.',
    tag: 'Центр',
  },
  {
    year: '🤝',
    title: 'Служба сурдопереводчиков',
    desc: 'Диспетчерская служба сурдопереводчиков, обеспечивающая коммуникацию между глухими людьми и учреждениями, работодателями, врачами.',
    tag: 'Сервис',
  },
  {
    year: '📺',
    title: 'Телестудия «Мир глухих»',
    desc: 'Профессиональная телестудия с республиканским охватом — информирование и объединение глухих людей по всему Казахстану.',
    tag: 'Медиа',
  },
];

const HELP_CARDS = [
  {
    title: 'Волонтёрство',
    icon: '🙋',
    short: 'Помогайте в мастерских и на мероприятиях',
    details:
      'Вы можете стать волонтёром в центре «Комек», помогать в мастерских, обучать ремёслам или поддерживать организационную деятельность ассоциации. Особенно нужны специалисты со знанием жестового языка.',
  },
  {
    title: 'Пожертвования',
    icon: '💝',
    short: 'Финансовая поддержка программ обучения',
    details:
      'Ваши пожертвования помогают нам продолжать курсы парикмахерского, маникюрного, швейного дела и народных ремёсел, а также развивать телестудию «Мир глухих». Реквизиты доступны по запросу.',
  },
  {
    title: 'Партнёрство и трудоустройство',
    icon: '🏢',
    short: 'Создавайте рабочие места для глухих',
    details:
      'Мы приглашаем компании и государственные организации к сотрудничеству: создание инклюзивных рабочих мест, заказы в мастерских центра «Комек», совместные проекты и программы трудоустройства.',
  },
  {
    title: 'Распространение информации',
    icon: '📢',
    short: 'Расскажите о нас другим',
    details:
      'Поделитесь информацией о нашей работе в социальных сетях, среди друзей и коллег. В Казахстане более 200 000 глухих людей — осведомлённость общества является первым шагом к их равным возможностям.',
  },
];

const FLOATING_ICONS = ['👋', '🤟', '✋', '🖐️', '👌', '🤙', '✌️', '🫶'];

/* ───────── component ───────── */
export default function ZhasNurPage() {
  const [activeSection, setActiveSection] = useState('hero');
  const [expandedHelp, setExpandedHelp] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [counters, setCounters] = useState(STATS.map(() => 0));

  /* ── scroll spy ── */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* ── reveal on scroll (timeline + slide-in cards) ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('zn-visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll('.zn-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ── animated counters ── */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !statsVisible) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [statsVisible]);

  useEffect(() => {
    if (!statsVisible) return;
    const duration = 1600;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounters(STATS.map((s) => Math.min(Math.round((step / steps) * s.value), s.value)));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [statsVisible]);

  /* ── smooth scroll ── */
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  }, []);

  return (
    <>
      {/* ── inline keyframes ── */}
      <style>{`
        /* ripple rings */
        @keyframes ripple {
          0% { transform: translate(-50%,-50%) scale(0.3); opacity: 0.6; }
          100% { transform: translate(-50%,-50%) scale(2.5); opacity: 0; }
        }
        .zn-ripple { animation: ripple 4s ease-out infinite; }
        .zn-ripple-2 { animation: ripple 4s ease-out 1s infinite; }
        .zn-ripple-3 { animation: ripple 4s ease-out 2s infinite; }
        .zn-ripple-4 { animation: ripple 4s ease-out 3s infinite; }

        /* hand morph */
        @keyframes handSwitch {
          0%,20%   { content: "🤟"; }
          25%,45%  { content: "✋"; }
          50%,70%  { content: "👋"; }
          75%,95%  { content: "🖐️"; }
          100%     { content: "🤟"; }
        }
        @keyframes handFloat {
          0%,100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-18px) rotate(8deg); }
          50% { transform: translateY(-6px) rotate(-5deg); }
          75% { transform: translateY(-22px) rotate(4deg); }
        }
        .zn-hand { animation: handFloat 5s ease-in-out infinite; }
        .zn-hand-delay { animation: handFloat 5s ease-in-out 1.5s infinite; }
        .zn-hand-delay2 { animation: handFloat 5s ease-in-out 3s infinite; }

        /* equalizer bars */
        @keyframes eqBar {
          0%,100% { height: 12px; }
          50% { height: var(--eq-h, 40px); }
        }
        .zn-eq-bar {
          animation: eqBar var(--eq-dur, 1s) ease-in-out infinite;
          animation-delay: var(--eq-delay, 0s);
        }

        /* gradient border spin */
        @keyframes gradBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .zn-grad-border {
          background: linear-gradient(270deg, #0ea5e9, #06b6d4, #14b8a6, #0ea5e9);
          background-size: 300% 300%;
          animation: gradBorder 4s ease infinite;
        }

        /* floating icons */
        @keyframes floatIcon {
          0%,100% { transform: translateY(0) rotate(0deg); opacity: 0.12; }
          50% { transform: translateY(-30px) rotate(15deg); opacity: 0.2; }
        }

        /* reveal on scroll */
        .zn-reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .zn-reveal.zn-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .zn-slide-left {
          opacity: 0;
          transform: translateX(-60px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .zn-slide-right {
          opacity: 0;
          transform: translateX(60px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .zn-slide-left.zn-visible,
        .zn-slide-right.zn-visible {
          opacity: 1;
          transform: translateX(0);
        }

        /* nav active pill */
        .zn-nav-link {
          position: relative;
          transition: color 0.2s;
        }
        .zn-nav-active {
          color: #0ea5e9;
        }
        .zn-nav-active::after {
          content: '';
          position: absolute;
          bottom: -4px; left: 0; right: 0;
          height: 2px;
          background: #0ea5e9;
          border-radius: 2px;
        }

        /* expandable card */
        .zn-expand-body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.45s ease, padding 0.3s ease;
        }
        .zn-expand-body.zn-open {
          max-height: 300px;
        }

        /* wave decoration */
        @keyframes waveSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* pulse glow for CTA */
        @keyframes pulseGlow {
          0%,100% { box-shadow: 0 0 0 0 rgba(14,165,233,0.4); }
          50% { box-shadow: 0 0 0 12px rgba(14,165,233,0); }
        }
        .zn-pulse { animation: pulseGlow 2.5s ease-in-out infinite; }

        /* timeline dot pulse */
        @keyframes dotPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(14,165,233,0.5); }
          50% { box-shadow: 0 0 0 8px rgba(14,165,233,0); }
        }
      `}</style>

      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-cyan-50 overflow-x-hidden">
        {/* ═══════════ NAV ═══════════ */}
        <nav className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 border-b border-sky-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            {/* logo */}
            <button
              onClick={() => scrollTo('hero')}
              className="flex items-center gap-2 focus:outline-none"
              aria-label="На главную"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-teal-400 flex items-center justify-center shadow">
                <span className="text-white font-bold text-sm">ЖН</span>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-sky-700 to-teal-600 bg-clip-text text-transparent">
                ЖасНур
              </span>
            </button>

            {/* desktop links */}
            <div className="hidden md:flex gap-6 text-sm font-medium">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className={`zn-nav-link ${activeSection === l.id ? 'zn-nav-active' : 'text-gray-600 hover:text-sky-600'}`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-sky-50 text-gray-700"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Меню"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {mobileMenuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>

          {/* mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-sky-100 px-6 py-4 space-y-3">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className={`block w-full text-left text-sm font-medium py-1 ${
                    activeSection === l.id ? 'text-sky-600' : 'text-gray-600'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </nav>

        {/* ═══════════ FLOATING ICONS (background decoration) ═══════════ */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
          {FLOATING_ICONS.map((icon, i) => (
            <span
              key={i}
              className="absolute text-3xl select-none"
              style={{
                left: `${10 + (i * 12) % 85}%`,
                top: `${5 + (i * 17) % 80}%`,
                animation: `floatIcon ${4 + (i % 3)}s ease-in-out ${i * 0.7}s infinite`,
                opacity: 0.1,
              }}
            >
              {icon}
            </span>
          ))}
        </div>

        {/* ═══════════ HERO ═══════════ */}
        <section
          id="hero"
          className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
        >
          {/* ripple circles */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            {['zn-ripple', 'zn-ripple-2', 'zn-ripple-3', 'zn-ripple-4'].map((cls) => (
              <div
                key={cls}
                className={`absolute rounded-full border-2 border-sky-300/40 ${cls}`}
                style={{
                  width: '500px',
                  height: '500px',
                  left: '50%',
                  top: '50%',
                }}
              />
            ))}
          </div>

          {/* animated hand illustrations */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <span className="zn-hand absolute text-7xl md:text-8xl" style={{ left: '8%', top: '18%', opacity: 0.15 }}>
              🤟
            </span>
            <span className="zn-hand-delay absolute text-6xl md:text-7xl" style={{ right: '10%', top: '22%', opacity: 0.12 }}>
              ✋
            </span>
            <span className="zn-hand-delay2 absolute text-5xl md:text-6xl" style={{ left: '15%', bottom: '15%', opacity: 0.1 }}>
              👋
            </span>
            <span className="zn-hand absolute text-6xl md:text-7xl" style={{ right: '12%', bottom: '20%', opacity: 0.1 }}>
              🖐️
            </span>
          </div>

          {/* content */}
          <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-teal-600 bg-teal-50 px-4 py-1.5 rounded-full mb-6">
              Общественное объединение
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Ассоциация глухих{' '}
              <span className="bg-gradient-to-r from-sky-600 to-teal-500 bg-clip-text text-transparent">
                ЖасНур
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Помогаем молодёжи с нарушениями слуха освоить ремесленные и творческие профессии,
              стать предпринимателями и обрести самостоятельность. Астана, Казахстан.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => scrollTo('help')}
                className="zn-pulse px-8 py-3.5 bg-gradient-to-r from-sky-500 to-teal-500 text-white rounded-full font-semibold text-lg hover:from-sky-600 hover:to-teal-600 transition-all shadow-lg"
              >
                Поддержать
              </button>
              <button
                onClick={() => scrollTo('about')}
                className="px-8 py-3.5 border-2 border-sky-300 text-sky-700 rounded-full font-semibold text-lg hover:bg-sky-50 transition-all"
              >
                Подробнее
              </button>
            </div>
          </div>

          {/* equalizer bars at bottom */}
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-1.5 h-16 pb-2 pointer-events-none" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="zn-eq-bar w-1.5 rounded-full bg-gradient-to-t from-sky-400/30 to-teal-300/30"
                style={{
                  ['--eq-h' as string]: `${16 + Math.sin(i * 0.8) * 24}px`,
                  ['--eq-dur' as string]: `${0.8 + (i % 5) * 0.2}s`,
                  ['--eq-delay' as string]: `${i * 0.08}s`,
                  height: '12px',
                }}
              />
            ))}
          </div>
        </section>

        {/* ═══════════ STATS ═══════════ */}
        <section id="stats" className="relative py-20" ref={statsRef}>
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className="zn-reveal bg-white rounded-2xl p-8 shadow-md border border-sky-100 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span className="text-4xl mb-3">{s.icon}</span>
                  <span className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-sky-600 to-teal-500 bg-clip-text text-transparent">
                    {counters[i]}
                    {s.suffix}
                  </span>
                  <span className="text-sm text-gray-500 mt-2 font-medium">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ ABOUT ═══════════ */}
        <section id="about" className="py-20 bg-white/60">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">О нас</h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                ОО «Ассоциация глухих ЖасНур» — общественное объединение в Астане, помогающее людям с нарушениями слуха обрести профессию и достойную жизнь.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {ABOUT_CARDS.map((c, i) => (
                <div
                  key={c.title}
                  className={`zn-reveal relative rounded-2xl p-[3px] group ${i % 2 === 0 ? 'zn-slide-left' : 'zn-slide-right'}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* animated gradient border */}
                  <div className="absolute inset-0 rounded-2xl zn-grad-border opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-white rounded-[14px] p-8 h-full">
                    <span className="text-4xl mb-4 block">{c.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{c.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ ACTIVITIES (vertical timeline) ═══════════ */}
        <section id="activities" className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                Наша деятельность
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Обучение профессиям, производственные мастерские, сурдоперевод и медиа.
              </p>
            </div>

            {/* timeline */}
            <div className="relative">
              {/* vertical line */}
              <div
                className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-300 via-teal-300 to-sky-300"
                style={{ transform: 'translateX(-50%)' }}
                aria-hidden="true"
              />

              <div className="space-y-12">
                {TIMELINE.map((item, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <div
                      key={item.year}
                      className={`zn-reveal relative flex flex-col md:flex-row ${
                        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                      } items-start md:items-center gap-6`}
                      style={{ transitionDelay: `${i * 120}ms` }}
                    >
                      {/* dot */}
                      <div
                        className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-sky-500 border-4 border-white shadow z-10"
                        style={{
                          transform: 'translate(-50%, 0)',
                          animation: 'dotPulse 2.5s ease-in-out infinite',
                          animationDelay: `${i * 0.4}s`,
                        }}
                      />

                      {/* card */}
                      <div
                        className={`ml-12 md:ml-0 md:w-[45%] ${
                          isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                        }`}
                      >
                        <div className="bg-white rounded-2xl p-6 shadow-md border border-sky-100 hover:shadow-xl transition-shadow">
                          <div className={`flex items-center gap-3 mb-2 flex-wrap ${isLeft ? 'md:justify-end' : ''}`}>
                            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
                              {item.year}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 font-medium">
                              {item.tag}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                          <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>

                      {/* spacer for opposite side */}
                      <div className="hidden md:block md:w-[45%]" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ HOW TO HELP (expandable cards) ═══════════ */}
        <section id="help" className="py-20 bg-gradient-to-br from-sky-600 via-sky-500 to-teal-500 text-white relative overflow-hidden">
          {/* wave decoration top */}
          <div className="absolute top-0 left-0 right-0 overflow-hidden" aria-hidden="true" style={{ height: '60px' }}>
            <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-full" style={{ display: 'block' }}>
              <path d="M0,60 C300,0 900,0 1200,60 L1200,0 L0,0 Z" fill="white" opacity="0.15" />
            </svg>
          </div>

          {/* equalizer bars (decorative) */}
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-2 h-20 pb-3 pointer-events-none opacity-20" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="zn-eq-bar w-2 rounded-full bg-white"
                style={{
                  ['--eq-h' as string]: `${20 + Math.cos(i * 0.6) * 30}px`,
                  ['--eq-dur' as string]: `${0.7 + (i % 4) * 0.25}s`,
                  ['--eq-delay' as string]: `${i * 0.1}s`,
                  height: '12px',
                }}
              />
            ))}
          </div>

          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Как вы можете помочь</h2>
              <p className="text-sky-100 max-w-xl mx-auto">
                Каждый вклад помогает нам делать мир доступнее. Выберите способ участия.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {HELP_CARDS.map((card, i) => (
                <div key={card.title} className="zn-reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                  <button
                    onClick={() => setExpandedHelp(expandedHelp === i ? null : i)}
                    className="w-full text-left bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/25 transition-all group focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-sky-500"
                    aria-expanded={expandedHelp === i}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-3xl flex-shrink-0">{card.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-bold">{card.title}</h3>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={`transform transition-transform duration-300 flex-shrink-0 ${
                              expandedHelp === i ? 'rotate-180' : ''
                            }`}
                          >
                            <polyline points="5 8 10 13 15 8" />
                          </svg>
                        </div>
                        <p className="text-sky-100 text-sm mt-1">{card.short}</p>
                      </div>
                    </div>
                    <div
                      className={`zn-expand-body ${expandedHelp === i ? 'zn-open' : ''}`}
                    >
                      <p className="text-sm text-sky-50 leading-relaxed pt-4 pl-12">
                        {card.details}
                      </p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ CONTACT ═══════════ */}
        <section id="contact" className="py-20 bg-white/60">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Контакты</h2>
              <p className="text-gray-500 max-w-md mx-auto">
                Свяжитесь с нами любым удобным способом. Мы рады каждому обращению.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { label: 'Адрес', value: 'ул. Александра Бараева, 10/5, Астана', icon: '📍' },
                { label: 'Телефон', value: '+7 (7172) 22-91-58', icon: '📞' },
                { label: 'Instagram', value: '@zhasnur', icon: '📸' },
              ].map((c, i) => (
                <div
                  key={c.label}
                  className={`zn-reveal bg-white rounded-2xl p-6 shadow-md border border-sky-100 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                    i % 2 === 0 ? 'zn-slide-left' : 'zn-slide-right'
                  }`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <span className="text-3xl mb-3 block">{c.icon}</span>
                  <h3 className="font-bold text-gray-900 mb-1">{c.label}</h3>
                  <p className="text-sky-600 text-sm font-medium">{c.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ FOOTER ═══════════ */}
        <footer className="bg-gray-900 text-white">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-teal-400 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ЖН</span>
                </div>
                <div>
                  <div className="font-bold text-lg">ОО Ассоциация глухих ЖасНур</div>
                  <div className="text-gray-400 text-sm">ул. Александра Бараева, 10/5, Астана</div>
                </div>
              </div>
              <div className="flex gap-6 text-sm text-gray-400">
                {NAV_LINKS.slice(1).map((l) => (
                  <button
                    key={l.id}
                    onClick={() => scrollTo(l.id)}
                    className="hover:text-white transition"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
              <span>&copy; 2026 ОО Ассоциация глухих ЖасНур. Все права защищены.</span>
              <span>Сделано с заботой об инклюзии</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
