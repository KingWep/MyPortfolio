import { useEffect, useState, useRef } from "react";
import { Menu, X, ChevronDown, Moon, Sun, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useTheme } from "../providers/ThemeProvider";

const links = [
  { href: "#home", label: "Home", sectionId: "home" },
  { href: "#about", label: "About", sectionId: "about" },
  { 
    label: "Work", 
    sectionId: "work",
    dropdown: [
      { href: "#experience", label: "Experience", sectionId: "experience" },
      { href: "#certificates", label: "Certificates", sectionId: "certificates" },
      { href: "#skills", label: "Skills", sectionId: "skills" },
      { href: "#projects", label: "Projects", sectionId: "projects" },
    ]
  },
  { href: "#contact", label: "Contact", sectionId: "contact" },
];

function baseLinkClass(isActive) {
  return [
    "rounded-full px-4 py-2 text-sm font-medium transition outline-none focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20",
    isActive
      ? "bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white shadow-md dark:shadow-none dark:bg-white/10 dark:text-foreground"
      : "text-slate-600 dark:text-muted-foreground hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-foreground",
  ].join(" ");
}

function NavItem({ link, activeSection, setOpenMobile }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (window.innerWidth >= 768) {
      clearTimeout(timeoutRef.current);
      setDropdownOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 768) {
      timeoutRef.current = setTimeout(() => setDropdownOpen(false), 200);
    }
  };

  const toggleDropdown = (e) => {
    if (window.innerWidth < 768) {
      e.preventDefault();
      setDropdownOpen(!dropdownOpen);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setDropdownOpen(!dropdownOpen);
    }
  };

  if (link.dropdown) {
    const isWorkActive = activeSection === "work" || link.dropdown.some(d => d.sectionId === activeSection);
    
    return (
      <div 
        className="relative group md:inline-block block"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={toggleDropdown}
          onKeyDown={handleKeyDown}
          className={`flex w-full items-center justify-between md:justify-center gap-1.5 ${baseLinkClass(isWorkActive)}`}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
        >
          {link.label}
          <ChevronDown size={14} className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="md:absolute md:top-full md:left-1/2 md:-translate-x-1/2 mt-2 md:mt-4 w-full md:w-48 rounded-xl border border-white/60 dark:border-white/10 bg-white/75 dark:bg-[oklch(0.18_0.06_285/0.95)] p-2 backdrop-blur-xl z-50 flex flex-col gap-1 overflow-hidden"
            >
              {link.dropdown.map((subItem) => (
                <a
                  key={subItem.href}
                  href={subItem.href}
                  onClick={() => {
                    setDropdownOpen(false);
                    if (setOpenMobile) setOpenMobile(false);
                  }}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition outline-none focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20 ${
                    activeSection === subItem.sectionId
                      ? "bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white dark:bg-white/10 dark:text-foreground"
                      : "text-slate-600 dark:text-muted-foreground hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-foreground"
                  }`}
                >
                  {subItem.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <a
      href={link.href}
      onClick={() => {
        if (setOpenMobile) setOpenMobile(false);
      }}
      className={`${baseLinkClass(activeSection === link.sectionId)} block md:inline-block`}
      aria-current={activeSection === link.sectionId ? "page" : undefined}
    >
      {link.label}
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "km" : "en";
    i18n.changeLanguage(newLang);
    localStorage.setItem("language", newLang);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = links.flatMap(link => 
      link.dropdown ? [link.sectionId, ...link.dropdown.map(d => d.sectionId)] : [link.sectionId]
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.5, 0.75],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);

      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 ${
            scrolled
              ? "border-white/60 dark:border-white/15 bg-white/75 dark:bg-[oklch(0.18_0.06_285/0.74)] backdrop-blur-2xl"
              : "border-white/60 dark:border-white/10 bg-white/75 dark:bg-[oklch(0.18_0.06_285/0.45)] backdrop-blur-lg"
          }`}
        >
          <a href="#home" className="group flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20 rounded-full">
            <img
              src="/images/profile.JPG"
              alt="LENG CHANTHA"
              className="h-10 w-10 rounded-full border-2 border-slate-200 dark:border-white/10"
            />
            <span className="text-sm font-semibold tracking-[0.2em] text-slate-900 dark:text-foreground transition group-hover:text-primary dark:group-hover:text-gradient">
              LENG CHANTHA
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavItem 
                key={link.label} 
                link={{...link, label: t(`nav.${link.label.toLowerCase()}`), dropdown: link.dropdown ? link.dropdown.map(d => ({...d, label: t(`nav.${d.label.toLowerCase()}`)})) : undefined}} 
                activeSection={activeSection} 
              />
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-xs font-medium text-slate-700 dark:text-foreground outline-none transition hover:bg-slate-50 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20 shadow-sm dark:shadow-none"
              aria-label="Toggle language"
            >
              <Globe size={14} />
              {i18n.language === "en" ? "KM" : "EN"}
            </button>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-foreground outline-none transition hover:bg-slate-50 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20 shadow-sm dark:shadow-none"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] dark:from-[oklch(0.65_0.25_295)] dark:to-[oklch(0.62_0.22_260)] px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg dark:shadow-[0_0_24px_oklch(0.65_0.25_295/0.45)] transition dark:hover:shadow-[0_0_36px_oklch(0.65_0.25_295/0.75)] outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:focus-visible:ring-white/20 transform hover:scale-105 duration-200"
            >
              {t('nav.letstalk')}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-foreground md:hidden outline-none focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div
          id="mobile-nav"
          className={`mt-3 origin-top overflow-hidden rounded-2xl border border-white/60 dark:border-white/10 bg-white/75 dark:bg-[oklch(0.18_0.06_285/0.78)] shadow-xl shadow-slate-200/40 dark:shadow-none backdrop-blur-xl transition-all duration-300 md:hidden ${
            open
              ? "max-h-[500px] translate-y-0 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 p-3">
            {links.map((link) => (
              <NavItem 
                key={link.label} 
                link={{...link, label: t(`nav.${link.label.toLowerCase()}`), dropdown: link.dropdown ? link.dropdown.map(d => ({...d, label: t(`nav.${d.label.toLowerCase()}`)})) : undefined}} 
                activeSection={activeSection} 
                setOpenMobile={setOpen} 
              />
            ))}
            <div className="mt-2 flex gap-2 border-t border-slate-200 dark:border-white/10 pt-2">
              <button
                onClick={() => { toggleLanguage(); setOpen(false); }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 py-2 text-sm font-medium text-slate-700 dark:text-foreground transition hover:bg-slate-50 dark:hover:bg-white/10 shadow-sm dark:shadow-none"
              >
                <Globe size={16} />
                {i18n.language === "en" ? "Khmer" : "English"}
              </button>
              <button
                onClick={() => { setTheme(theme === "dark" ? "light" : "dark"); setOpen(false); }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 py-2 text-sm font-medium text-slate-700 dark:text-foreground transition hover:bg-slate-50 dark:hover:bg-white/10 shadow-sm dark:shadow-none"
              >
                {theme === "dark" ? <><Sun size={16} /> Light</> : <><Moon size={16} /> Dark</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}