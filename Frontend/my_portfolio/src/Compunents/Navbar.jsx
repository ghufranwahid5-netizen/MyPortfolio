import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Mail,
  Code2,
  ArrowUpRight,
  Sparkles,
  Home,
  User,
  Cpu,
  FolderGit2,
  Send,
} from 'lucide-react';

const currentYear = new Date().getFullYear();

/* ---------- Local brand icon SVGs (brand icons were removed from lucide-react v1.0) ---------- */
const GithubIcon = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
  </svg>
);

const LinkedinIcon = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const NAV_LINKS = [
  { name: 'Home', href: '#home', subtitle: 'Overview & Hero', icon: Home },
  { name: 'About', href: '#about', subtitle: 'Story & Experience', icon: User },
  { name: 'Skills', href: '#skills', subtitle: 'Tech Stack & Tools', icon: Cpu },
  { name: 'Projects', href: '#projects', subtitle: 'Selected Works', icon: FolderGit2 },
  { name: 'Contact', href: '#contact', subtitle: 'Start a Conversation', icon: Send },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 20);

      // Scroll progress percentage
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (currentScroll / totalHeight) * 100))
        );
      }

      // Active section spy
      const scrollPos = currentScroll + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.substring(1);
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Automatically close mobile menu if resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  // Lock body scroll & close on Escape key
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // ✅ FIX: Custom smooth scroll handler (works even if #home section is missing)
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);

    const id = href.substring(1);

    // Special case: "home" always scrolls to top
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const section = document.getElementById(id);
    if (section) {
      const navbarHeight = 80; // adjust if your navbar height changes
      const top =
        section.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Custom keyframe animations */}
      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.08); }
          66% { transform: translate(-25px, 25px) scale(0.95); }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-blob {
          animation: blobFloat 10s infinite ease-in-out;
        }
        .animate-blob-delayed {
          animation: blobFloat 12s infinite ease-in-out 3s;
        }
        .animate-shimmer {
          animation: shimmerSweep 2.5s infinite;
        }
        /* ✅ FIX: prevent sections from hiding under fixed navbar */
        html {
          scroll-behavior: smooth;
        }
        section[id] {
          scroll-margin-top: 80px;
        }
      `}</style>

      {/* FULL-WIDTH TOP NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ${
          scrolled && !isOpen
            ? 'bg-slate-950/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]'
            : isOpen
            ? 'bg-transparent border-b border-white/10'
            : 'bg-slate-950/30 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="w-full px-5 sm:px-8 lg:px-14"
        >
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* BRAND LOGO */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 group z-50"
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-[1px] shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/60 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                <div className="w-full h-full rounded-[11px] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-extrabold text-white tracking-tight leading-none">
                  Ghufran
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                    Wahid
                  </span>
                </span>
                <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400 font-medium mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 -ml-3" />
                  Available for projects
                </span>
              </div>
            </a>

            {/* DESKTOP CENTER LINKS (Hidden below lg) */}
            <ul className="hidden lg:flex items-center gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`group relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 flex items-center gap-2 ${
                        isActive
                          ? 'text-white bg-white/[0.08]'
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 transition-all duration-300 ${
                          isActive
                            ? 'w-2/3 opacity-100'
                            : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-70'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-3 z-50">
              {/* Desktop Socials */}
              <div className="hidden md:flex items-center gap-1 pr-2 border-r border-white/10">
                <a
                  href="https://github.com/ghufranwahid5-netizen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
              </div>

              {/* Animated Shimmer Hire Me CTA */}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="hidden sm:inline-flex relative overflow-hidden items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
                <span className="relative">Hire Me</span>
                <ArrowUpRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* MOBILE/TABLET ONLY MENU BUTTON */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                className="lg:hidden group flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white transition-all duration-300 active:scale-95"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-300 group-hover:text-white">
                  {isOpen ? 'Close' : 'Menu'}
                </span>
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <Menu
                    size={20}
                    className={`absolute transition-all duration-300 ${
                      isOpen
                        ? 'opacity-0 rotate-90 scale-50'
                        : 'opacity-100 rotate-0 scale-100'
                    }`}
                  />
                  <X
                    size={20}
                    className={`absolute transition-all duration-300 text-pink-400 ${
                      isOpen
                        ? 'opacity-100 rotate-0 scale-100'
                        : 'opacity-0 -rotate-90 scale-50'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </nav>

        {/* FULL-WIDTH SCROLL PROGRESS LINE */}
        <div className="w-full h-[2px] bg-white/[0.04]">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-150 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* FULL-SCREEN ANIMATED OVERLAY MENU (Mobile & Tablet) */}
      <div
        aria-hidden={!isOpen}
        className={`lg:hidden fixed inset-0 z-40 w-screen h-screen bg-slate-950/95 backdrop-blur-3xl transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] overflow-y-auto ${
          isOpen
            ? 'opacity-100 pointer-events-auto [clip-path:circle(150%_at_95%_5%)]'
            : 'opacity-0 pointer-events-none [clip-path:circle(0%_at_95%_5%)]'
        }`}
      >
        {/* Ambient Animated Background Blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-600/20 blur-[120px] animate-blob" />
          <div className="absolute top-1/2 -right-24 w-[28rem] h-[28rem] rounded-full bg-purple-600/20 blur-[130px] animate-blob-delayed" />
          <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-pink-600/15 blur-[120px] animate-blob" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        {/* Full-Screen Inner Container */}
        <div className="relative z-10 min-h-screen w-full max-w-4xl mx-auto px-6 sm:px-10 pt-28 pb-12 flex flex-col justify-between">
          <div>
            <p
              className={`text-xs font-mono uppercase tracking-[0.25em] text-indigo-400 mb-6 flex items-center gap-2 transition-all duration-500 ${
                isOpen
                  ? 'opacity-100 translate-y-0 delay-150'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Navigation
            </p>

            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href.substring(1);
                const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
                const Icon = link.icon;

                return (
                  <li
                    key={link.name}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{
                      transitionDelay: isOpen ? `${150 + index * 75}ms` : '0ms',
                    }}
                    className={`transition-all duration-500 ease-out ${
                      isOpen
                        ? 'opacity-100 translate-y-0 translate-x-0'
                        : 'opacity-0 translate-y-8 -translate-x-4'
                    }`}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`group flex items-center justify-between py-3 border-b border-white/[0.07] transition-all duration-300 ${
                        isDimmed ? 'opacity-35' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs sm:text-sm text-indigo-400/80 group-hover:text-pink-400 transition-colors">
                          0{index + 1}
                        </span>
                        <span
                          className={`text-3xl sm:text-5xl font-extrabold tracking-tight transition-all duration-300 group-hover:translate-x-2 ${
                            isActive
                              ? 'text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400'
                              : 'text-white group-hover:text-indigo-200'
                          }`}
                        >
                          {link.name}
                        </span>
                        <span className="hidden sm:inline-block text-sm text-slate-500">
                          — {link.subtitle}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-400 group-hover:text-white group-hover:bg-indigo-500/20 group-hover:border-indigo-400/40 transition-all duration-300">
                          <Icon className="w-5 h-5" />
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Mobile Drawer Footer */}
          <div
            style={{ transitionDelay: isOpen ? '500ms' : '0ms' }}
            className={`pt-8 mt-8 border-t border-white/10 space-y-4 transition-all duration-500 ${
              isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/ghufranwahid5-netizen"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
            </div>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 shadow-lg shadow-indigo-500/30"
            >
              <Mail className="w-4 h-4" />
              Hire Me
            </a>

            <p className="text-center text-xs text-slate-500">
              © {currentYear} Ghufran Wahid. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;