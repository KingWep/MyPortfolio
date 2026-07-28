import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import ExperienceCard from "../components/ExperienceCard";

const experienceData = [
  {
    title: "Frontend Developer Intern",
    company: "KRU IT Solution (ETEC Center) | Phnom Penh",
    type: "Internship",
    duration: "Feb 2026 - Apr 2026",
    description: "Completed a structured 10-week frontend development internship.",
    responsibilities: [
      "Built responsive UI components with React to support the center's web application across desktop and mobile",
      "Debugged and resolved UI issues in collaboration with a development team, improving overall interface quality and consistency",
      "Delivered assigned frontend tasks on schedule across a structured 10-week internship program",
      "Implemented modern web standards (semantic HTML, responsive CSS) to boost performance and cross-browser compatibility",
      "Collaborated using Git and GitHub for version control, and worked from Figma designs to ensure accurate, pixel-close UI implementation"
    ],
    technologies: [
      "React.js",
      "HTML5",
      "CSS3",
      "Git",
      "Figma"
    ]
  }
];

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="relative py-24 min-h-[80vh] flex flex-col justify-center bg-slate-50 dark:bg-transparent">
      <div className="mx-auto max-w-7xl px-4 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            {t('experience.title')} <span className="text-gradient">{t('experience.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('experience.subtitle')}
          </p>
        </motion.div>

        <div className="w-full relative">
          {/* Subtle background glow for the full-width card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-tr from-[#8B5CF6]/20 to-[#EC4899]/20 blur-[100px] rounded-full pointer-events-none -z-10" />

          {experienceData.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="w-full"
            >
              <ExperienceCard {...exp} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
