import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  burgerkingproject,
  myeshopproject,
  lengchanthaportfolio,
  velorashopproject,
  ceramicshopproject,
  roomrentalsproject,
} from "../../public/images";

const projects = [
  {
    title: "Room Rental Management System",
    desc: "Full-stack rental system with admin/user roles, booking management, payments, and cloud image storage.",
    image: roomrentalsproject,
    stack: ["Laravel", "PostgreSQL", "Bootstrap", "Tailwind CSS", "Cloudinary", "Render"],
    gradient: "from-[#8B5CF6] to-[#3B82F6]",
    github: "https://github.com/KingWep/KhmerRoom",
    demo: "https://khmer-room.onrender.com",
  },
  {
    title: "Eshop Admin Panel",
    desc: "Admin dashboard for managing products, orders, and users with Java Spring Boot API integration and secure data handling.",
    image: myeshopproject,
    stack: ["React", "Tailwind", "Spring Boot(API)", "Framer Motion"],
    gradient: "from-[#A855F7] to-[#EC4899]",
    github: "https://github.com/KingWep/Admin-EShop.git",
    demo: "https://admin-e-shop-6cfm.vercel.app/",
  },
  {
    title: "Burger King Clone",
    desc: "Modern restaurant web UI featuring product showcase, smooth interactions, and responsive design for an engaging user experience.",
    image: burgerkingproject,
    stack: ["React", "Tailwind", "Swiper"],
    gradient: "from-[#F97316] to-[#EF4444]",
    github: "https://github.com/KingWep/BugerKing",
    demo: "https://buger-king-3jlt.vercel.app/",
  },
  {
    title: "LENG-CHANTHA Portfolio",
    desc: "Personal portfolio showcasing projects, skills, and experience with smooth animations.",
    image: lengchanthaportfolio,
    stack: ["React.js", "Tailwind CSS", "Framer Motion"],
    gradient: "from-[#10B981] to-[#3B82F6]",
    github: "https://github.com/KingWep/MyPortfolio",
    demo: "https://leng-chanthaportfolio.vercel.app/",
  },
  {
    title: "Velora Shop",
    desc: "Modern e-commerce UI built with React and Tailwind for seamless browsing experience.",
    image: velorashopproject,
    stack: ["React.js", "Tailwind CSS"],
    gradient: "from-[#06B6D4] to-[#3B82F6]",
    github: "https://github.com/KingWep/VeloraShop",
    demo: "https://velora-shop-three.vercel.app/",
  },
  {
    title: "Ceramic Shop",
    desc: "Static website with authentication flow including login, register, and password reset.",
    image: ceramicshopproject,
    stack: ["HTML", "CSS", "JavaScript"],
    gradient: "from-[#F97316] to-[#EF4444]",
    github: "https://github.com/KingWep/Ceramic-Shop",
    demo: "https://ceramic-shop-sand.vercel.app/",
  },
];

export default function Projects() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");

  const allTechs = useMemo(() => {
    const techs = new Set();
    projects.forEach(p => p.stack.forEach(s => techs.add(s)));
    return ["All", ...Array.from(techs)];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                            p.desc.toLowerCase().includes(search.toLowerCase());
      const matchesTech = selectedTech === "All" || p.stack.includes(selectedTech);
      return matchesSearch && matchesTech;
    });
  }, [search, selectedTech]);

  return (
    <section id="projects" className="relative py-24 min-h-screen bg-white dark:bg-transparent">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-foreground">
            {t('projects.title')} <span className="text-gradient">{t('projects.titleHighlight')}</span>
          </h2>
        </motion.div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12">
          {/* Scrollable Filter Tabs */}
          <div className="w-full lg:w-auto overflow-x-auto pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="flex gap-2 p-1.5 bg-slate-100 dark:bg-white/5 rounded-full border border-slate-200 dark:border-white/10 w-max">
              {allTechs.map(tech => (
                <button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={`relative whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                    selectedTech === tech
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {selectedTech === tech && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      style={{ zIndex: 0 }}
                    />
                  )}
                  <span className="relative z-10">{tech === "All" ? t('common.all') : tech}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative w-full lg:w-72 shrink-0 group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] rounded-full blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-500" />
            <div className="relative flex items-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full px-4 py-3 shadow-sm dark:shadow-none backdrop-blur-md transition-all group-focus-within:border-primary/50 dark:group-focus-within:border-white/20">
              <Search className="text-slate-400 w-4 h-4 mr-3" />
              <input
                type="text"
                placeholder={t('common.search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((p) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={p.title}
              >
                <ProjectCard
                  title={p.title}
                  desc={p.desc}
                  image={p.image}
                  stack={p.stack}
                  gradient={p.gradient}
                  github={p.github}
                  demo={p.demo}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}