import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowLeft } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";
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
    longDesc: "A comprehensive room rental management system built with Laravel and PostgreSQL. It features robust authentication, role-based access control for admins and users, booking management, integrated payment tracking, and secure cloud image storage via Cloudinary.",
  },
  {
    title: "Burger King Clone",
    desc: "Modern restaurant web UI featuring product showcase, smooth interactions, and responsive design for an engaging user experience.",
    image: burgerkingproject,
    stack: ["React", "Tailwind", "Swiper"],
    gradient: "from-[#F97316] to-[#EF4444]",
    github: "https://github.com/KingWep/BugerKing",
    demo: "https://buger-king-3jlt.vercel.app/",
    longDesc: "A pixel-perfect clone of the Burger King website emphasizing a modern web UI. Developed with React and Tailwind CSS, it features a dynamic product showcase, smooth scrolling interactions with Swiper, and a fully responsive design tailored for mobile and desktop.",
  },
  {
    title: "Eshop Admin Panel",
    desc: "Admin dashboard for managing products, orders, and users with Java Spring Boot API integration and secure data handling.",
    image: myeshopproject,
    stack: ["React", "Tailwind", "Spring Boot(API)", "Framer Motion"],
    gradient: "from-[#A855F7] to-[#EC4899]",
    github: "https://github.com/KingWep/EShop",
    demo: "https://admin-e-shop-6cfm.vercel.app/",
    longDesc: "A powerful admin dashboard built with React and Tailwind CSS, connected to a secure Java Spring Boot API. It provides comprehensive tools for managing e-commerce products, tracking orders, handling users, and viewing analytics with smooth Framer Motion animations.",
  },
  {
    title: "LENG-CHANTHA Portfolio",
    desc: "Personal portfolio showcasing projects, skills, and experience with smooth animations.",
    image: lengchanthaportfolio,
    stack: ["React.js", "Tailwind CSS", "Framer Motion"],
    gradient: "from-[#10B981] to-[#3B82F6]",
    github: "https://github.com/KingWep/MyPortfolio",
    demo: "https://leng-chanthaportfolio.vercel.app/",
    longDesc: "My personal developer portfolio built with React.js and Tailwind CSS. It highlights my professional experience, skills, and projects using a modern glassmorphism aesthetic, complete with engaging Framer Motion page transitions and interactive elements.",
  },
  {
    title: "Velora Shop",
    desc: "Modern e-commerce UI built with React and Tailwind for seamless browsing experience.",
    image: velorashopproject,
    stack: ["React.js", "Tailwind CSS"],
    gradient: "from-[#06B6D4] to-[#3B82F6]",
    github: "https://github.com/KingWep/VeloraShop",
    demo: "https://velora-shop-three.vercel.app/",
    longDesc: "A sleek and modern e-commerce user interface created with React and Tailwind CSS. Velora Shop focuses on providing a seamless and intuitive browsing experience with fast load times and clean component architecture.",
  },
  {
    title: "Ceramic Shop",
    desc: "Static website with authentication flow including login, register, and password reset.",
    image: ceramicshopproject,
    stack: ["HTML", "CSS", "JavaScript"],
    gradient: "from-[#F97316] to-[#EF4444]",
    github: "https://github.com/KingWep/Ceramic-Shop",
    demo: "https://ceramic-shop-sand.vercel.app/",
    longDesc: "A classic static website built with pure HTML, CSS, and JavaScript. It demonstrates a complete frontend authentication flow including interactive login, register, and password reset pages.",
  },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();

  const project = projects.find(p => p.title.toLowerCase().replace(/\s+/g, "-") === slug);

  if (!project) {
    return <Navigate to="/#projects" replace />;
  }

  const githubHref = project.github && project.github !== "#" ? project.github : null;
  const demoHref = project.demo && project.demo !== "#" ? project.demo : null;
  const placeholderGradient = project.gradient || "from-[#8B5CF6] to-[#3B82F6]";

  return (
    <section className="relative py-24 min-h-screen">
      <SEO title={project.title} description={project.desc} ogImage={project.image} />
      <div className="mx-auto max-w-4xl px-4">
        
        <Link to="/#projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition mb-8">
          <FiArrowLeft /> Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl glass-strong neon-border overflow-hidden"
        >
          {/* Header Image */}
          <div className="relative h-64 sm:h-96 w-full">
            {project.image ? (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            ) : (
              <div className={`h-full w-full bg-gradient-to-br ${placeholderGradient}`}>
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">{project.title}</h1>
              <div className="flex flex-wrap gap-2">
                {project.stack.map(tech => (
                  <span key={tech} className="rounded-md border border-white/20 bg-black/40 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-white">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-10 space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-3">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                {project.longDesc || project.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold transition hover:border-[oklch(0.65_0.25_295)] hover:text-[oklch(0.78_0.18_295)] hover:shadow-[0_0_15px_oklch(0.65_0.25_295/0.3)]"
                >
                  <FiGithub size={18} /> View Source Code
                </a>
              )}
              {demoHref && (
                <a
                  href={demoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[oklch(0.65_0.25_295)] to-[oklch(0.62_0.22_260)] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_oklch(0.65_0.25_295/0.4)] transition hover:shadow-[0_0_30px_oklch(0.65_0.25_295/0.8)]"
                >
                  <FiExternalLink size={18} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
