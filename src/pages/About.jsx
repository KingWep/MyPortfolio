import { motion } from "framer-motion";
import { FiCode, FiLayers, FiZap, FiHeart } from "react-icons/fi";

import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  const items = [
    { Icon: FiCode, title: t('about.items.cleanCode.title'), desc: t('about.items.cleanCode.desc') },
    { Icon: FiLayers, title: t('about.items.fullstack.title'), desc: t('about.items.fullstack.desc') },
    { Icon: FiZap, title: t('about.items.performance.title'), desc: t('about.items.performance.desc') },
    { Icon: FiHeart, title: t('about.items.passion.title'), desc: t('about.items.passion.desc') },
  ];

  return (
    <section id="about" className="relative py-24">
      {/* floating shapes */}
      <div className="pointer-events-none absolute -top-20 -left-10 h-72 w-72 rounded-full bg-[oklch(0.65_0.25_295/0.18)] blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[oklch(0.62_0.22_260/0.18)] blur-3xl animate-float-slow" />

      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-bold">
            {t('about.title')} <span className="text-gradient">{t('about.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 relative rounded-2xl bg-white dark:glass-strong border border-slate-200 dark:border-transparent shadow-xl shadow-slate-200/40 dark:shadow-none dark:neon-border p-8"
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t('about.bio1')}
            </p>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t('about.bio2')}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">{t('about.name')}</span> <span className="font-medium">{t('about.nameValue')}</span></div>
              <div><span className="text-muted-foreground">{t('about.role')}</span> <span className="font-medium">{t('about.roleValue')}</span></div>
              <div><span className="text-muted-foreground">{t('about.location')}</span> <span className="font-medium">{t('about.locationValue')}</span></div>
              <div><span className="text-muted-foreground">{t('about.status')}</span> <span className="font-medium text-emerald-400">{t('about.statusValue')}</span></div>
            </div>
          </motion.div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {items.map((it, i) => {
              const Icon = it.Icon;

              return (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-2xl bg-white dark:glass border border-slate-200 dark:border-transparent shadow-md shadow-slate-200/40 dark:shadow-none p-5 hover:glow-purple transition-shadow"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.62_0.22_260)] text-white shadow-[0_0_20px_oklch(0.65_0.25_295/0.5)]">
                    <Icon size={18} />
                  </div>

                  <h3 className="mt-3 font-semibold">{it.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{it.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}