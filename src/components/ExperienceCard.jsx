import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiCheckCircle } from "react-icons/fi";

export default function ExperienceCard({
  title,
  company,
  type,
  duration,
  description,
  responsibilities,
  technologies,
  achievements,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[24px] bg-white dark:bg-transparent border border-slate-200 dark:border-transparent shadow-xl shadow-slate-200/40 dark:shadow-none dark:glass-strong dark:neon-border p-6 sm:p-8 transition-all duration-300"
    >
      <div className="relative z-10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-foreground group-hover:text-primary dark:group-hover:text-gradient transition duration-300">
              {title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-muted-foreground">
              <span className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-white/90">
                <FiBriefcase size={16} className="text-primary dark:text-[oklch(0.65_0.25_295)]" />
                {company}
              </span>
              <span className="hidden sm:block text-slate-300 dark:text-white/20">•</span>
              <span className="rounded-full bg-slate-100 dark:bg-white/10 px-3 py-1 text-xs font-medium text-slate-700 dark:text-white/80">
                {type}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2 text-sm font-medium text-slate-800 dark:text-white/90 sm:shrink-0">
            <FiCalendar size={16} className="text-primary dark:text-[oklch(0.65_0.25_295)]" />
            {duration}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-muted-foreground">
          {description}
        </p>

        {responsibilities && responsibilities.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-800 dark:text-white/90">Responsibilities:</h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-muted-foreground">
                  <FiCheckCircle size={16} className="mt-0.5 shrink-0 text-primary dark:text-[oklch(0.65_0.25_295)]" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {achievements && achievements.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-800 dark:text-white/90">Key Achievements:</h4>
            <ul className="space-y-2">
              {achievements.map((ach, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary dark:bg-[oklch(0.65_0.25_295)]" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {technologies && technologies.length > 0 && (
          <div className="pt-4 border-t border-slate-200 dark:border-white/10">
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-purple-100 dark:border-white/10 bg-[#F3E8FF] dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#7C3AED] dark:text-muted-foreground transition-colors hover:bg-purple-100 dark:hover:border-[oklch(0.65_0.25_295)] dark:hover:text-[oklch(0.78_0.18_295)] cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <motion.div
        className="pointer-events-none absolute -inset-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at 50% 50%, oklch(0.65 0.25 295 / 0.15), transparent 60%)",
        }}
      />
    </motion.article>
  );
}
