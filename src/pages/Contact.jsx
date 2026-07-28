import { motion } from "framer-motion";
import { FiMail, FiSend, FiMapPin, FiPhone } from "react-icons/fi";
import { SiGithub, SiInstagram, SiFacebook, SiTelegram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import {useRef, useState} from "react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const socials = [
  { Icon: SiGithub, href: "https://github.com/KingWep", label: "GitHub" },
  { Icon: FaLinkedin, href: "https://www.linkedin.com/in/leng-chantha-460b59385?utm_source=share_via&utm_content=profile&utm_medium=member_ios", label: "LinkedIn" },
  { Icon: SiTelegram, href: "https://t.me/thadev168", label: "Telegram" },
  { Icon: SiFacebook, href: "https://facebook.com/tha.nevercare.168", label: "Facebook" },
  { Icon: SiInstagram, href: "https://www.instagram.com/tha.minidev/", label: "Instagram" },
];

export default function Contact() {
  const { t } = useTranslation();
  const form = useRef();
  const [sent, setSent] = useState(false);

  const sendEmail = (e) => {
  e.preventDefault();

  const formData = new FormData(form.current);
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setSent(true);
      // clear form and show success toast
      if (form.current) form.current.reset();
      toast.success(t('common.sent'));
      setTimeout(() => setSent(false), 2500);
    })
    .catch((err) => {
      console.log(err);
      toast.error("Failed to send message");
    });
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-50 dark:bg-transparent">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-foreground">
            {t('contact.title')} <span className="text-gradient">{t('contact.titleHighlight')}</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-muted-foreground">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { Icon: FiMail, label: t('contact.labels.Email'), val: "lengchanthaa168@email.com" },
              { Icon: FiPhone, label: t('contact.labels.Phone'), val: "+855 96 51 34 829" },
              { Icon: FiMapPin, label: t('contact.labels.Location'), val: "Phnom Penh, Cambodia" },
            ].map((it) => {
              const Icon = it.Icon;

              return (
                <div key={it.label} className="flex items-center gap-4 rounded-[24px] bg-white dark:bg-transparent border border-slate-200 dark:border-transparent p-4 shadow-xl shadow-slate-200/40 dark:shadow-none dark:glass">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] dark:from-[oklch(0.65_0.25_295)] dark:to-[oklch(0.62_0.22_260)] text-white shadow-md dark:shadow-[0_0_18px_oklch(0.65_0.25_295/0.5)]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-muted-foreground">{it.label}</div>
                    <div className="font-medium text-slate-900 dark:text-foreground">{it.val}</div>
                  </div>
                </div>
              );
            })}

            <div className="rounded-[24px] bg-white dark:bg-transparent border border-slate-200 dark:border-transparent p-5 shadow-xl shadow-slate-200/40 dark:shadow-none dark:glass">
              <div className="text-sm text-slate-500 dark:text-muted-foreground mb-3">{t('contact.findMe')}</div>
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => {
                  const Icon = s.Icon;

                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-foreground transition hover:bg-white hover:border-purple-200 hover:text-primary dark:hover:border-[oklch(0.65_0.25_295)] dark:hover:text-[oklch(0.78_0.18_295)] hover:shadow-lg dark:hover:shadow-[0_0_18px_oklch(0.65_0.25_295/0.6)]"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            ref={form}
            onSubmit={sendEmail}
            className="lg:col-span-3 rounded-[24px] bg-white/80 dark:bg-transparent backdrop-blur-xl border border-white/60 dark:border-transparent shadow-xl shadow-slate-200/40 dark:shadow-none dark:glass-strong p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label={t('contact.labels.Name')}
                id="name"
                name="name"
                placeholder={t('contact.placeholders.name')}
              />
              <Field
                label={t('contact.labels.Email')}
                id="email"
                name="email"
                type="email"
                placeholder={t('contact.placeholders.email')}
              />
            </div>

              <Field
                label={t('contact.labels.Subject')}
                id="subject"
                name="subject"
                placeholder={t('contact.placeholders.subject')}
              />
            <div>
              <label
                htmlFor="msg"
                className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-muted-foreground"
              >
                {t('contact.labels.Message')}
              </label>

              <textarea
                id="msg"
                name="message"
                rows={5}
                required
                placeholder={t('contact.placeholders.message')}
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white outline-none transition focus:border-primary dark:focus:border-[oklch(0.65_0.25_295)] focus:ring-4 focus:ring-primary/10 dark:focus:shadow-[0_0_0_3px_oklch(0.65_0.25_295/0.18)] focus:bg-white dark:focus:bg-white/[0.07] shadow-inner dark:shadow-none"
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] dark:from-[oklch(0.65_0.25_295)] dark:to-[oklch(0.62_0.22_260)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl dark:shadow-[0_0_30px_oklch(0.65_0.25_295/0.55)] transition dark:hover:shadow-[0_0_45px_oklch(0.65_0.25_295/0.9)]"
            >
              {sent ? (
                t('common.sent')
              ) : (
                <>
                  {t('common.send')} <FiSend className="transition group-hover:translate-x-1" />
                </>
              )}   
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, name, type = "text", placeholder }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-muted-foreground"
      >
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white outline-none transition focus:border-primary dark:focus:border-[oklch(0.65_0.25_295)] focus:ring-4 focus:ring-primary/10 dark:focus:shadow-[0_0_0_3px_oklch(0.65_0.25_295/0.18)] focus:bg-white dark:focus:bg-white/[0.07] shadow-inner dark:shadow-none"
      />
    </div>
  );
}