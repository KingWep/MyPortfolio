import { useState } from "react";
import { motion } from "framer-motion";
import { FiAward, FiCalendar, FiDownload, FiLoader } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function CertificateCard({ title, issuer, date, image, description, onView }) {
  const { t } = useTranslation();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    if (!image || isDownloading) return;
    setIsDownloading(true);

    const filename = image.split("/").pop() || `${title}.jpg`;

    // Load image via <img> element (always works for same-origin, no CORS required)
    const img = new Image();

    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = this.naturalWidth;
      canvas.height = this.naturalHeight;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(this, 0, 0);

      // Convert canvas to blob and trigger real download
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            // Canvas failed — open in new tab as last resort
            window.open(image, "_blank");
            setIsDownloading(false);
            return;
          }
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = blobUrl;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(blobUrl), 200);
          setIsDownloading(false);
        },
        "image/jpeg",
        0.92
      );
    };

    img.onerror = () => {
      // Image failed to load — open in new tab as last resort
      window.open(image, "_blank");
      setIsDownloading(false);
    };

    // Start loading — same-origin, no crossOrigin needed
    img.src = image;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-[24px] bg-white dark:bg-transparent border border-slate-200 dark:border-transparent shadow-xl shadow-slate-200/40 dark:shadow-none dark:glass-strong dark:neon-border h-full transition-all duration-300"
    >
      {/* Image — display only */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50 dark:bg-gradient-to-br dark:from-white/5 dark:to-white/10 p-4 flex items-center justify-center border-b border-slate-100 dark:border-transparent">
        {image ? (
          <motion.img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-contain rounded-lg drop-shadow-lg"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-white/30">
            <FiAward size={48} className="mb-2" />
            <span className="text-sm">No Image</span>
          </div>
        )}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        />
      </div>

      <div className="relative z-10 flex flex-col flex-grow p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-foreground group-hover:text-primary dark:group-hover:text-gradient transition duration-300">
            {title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-medium text-slate-700 dark:text-white/80">{issuer}</span>
            <span className="text-slate-300 dark:text-white/20">•</span>
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-muted-foreground">
              <FiCalendar size={14} />
              {date}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-muted-foreground flex-grow line-clamp-3">
          {description}
        </p>

        <div className="pt-4 mt-auto border-t border-slate-200 dark:border-white/10">
          <motion.button
            onClick={handleDownload}
            disabled={isDownloading || !image}
            whileHover={{ scale: isDownloading ? 1 : 1.02 }}
            whileTap={{ scale: isDownloading ? 1 : 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white dark:bg-white/5 hover:bg-purple-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-foreground transition-colors hover:border-purple-200 hover:text-primary dark:hover:border-[oklch(0.65_0.25_295)] dark:hover:text-[oklch(0.78_0.18_295)] outline-none focus-visible:ring-2 focus-visible:ring-black/10 dark:focus-visible:ring-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <>
                <FiLoader size={16} className="animate-spin" />
                Downloading...
              </>
            ) : (
              <>
                {t("common.downloadCertificate")}
                <FiDownload size={16} />
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
