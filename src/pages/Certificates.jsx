import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import CertificateCard from "../components/CertificateCard";
import { useTranslation } from "react-i18next";

const certificatesData = [
  {
    title: "Internship in Frontend Development",
    issuer: "KRU IT Solution & ETEC Center",
    date: "April 30, 2026",
    image: "/certificates/Internship Etec.JPG",
    description: "Successfully completed an internship in Frontend Development at KRU IT Solution, demonstrating dedication, teamwork, and commitment to professional growth."
  },
  {
    title: "Basic & Advance C++ / OOP / Algorithm",
    issuer: "ETEC Center",
    date: "March 15, 2025",
    image: "/certificates/Bacic,Advance C++,OOP.JPG",
    description: "Successfully completed all requirements for completion of the Computer Training Courses in Basic /Advance C++ /OOP /Algorithm &Project Courses."
  },
  {
    title: "Basic & Advance PHP / Ajax / Laravel",
    issuer: "ETEC Center",
    date: "January 15, 2026",
    image: "/certificates/BasicAdvance PHP,Ajax,Laravel.JPG",
    description: "Successfully completed all requirements for completion of the Computer Training Courses in Basic /Advance PHP /Ajax /Laravel &Project Courses."
  },
  {
    title: "Basic Computer / Network & Installation",
    issuer: "ETEC Center",
    date: "March 15, 2025",
    image: "/certificates/Computer, Network.JPG",
    description: "Successfully completed all requirements for completion of the Computer Training Courses in Basic Computer /Network &Installation."
  },
  {
    title: "HTML, CSS, Bootstrap, JavaScript, ReactJs",
    issuer: "ETEC Center",
    date: "October 15, 2025",
    image: "/certificates/HTML, CSS, React.JPG",
    description: "Successfully completed all requirements for completion of the Computer Training Courses in HTML ,CSS ,Bootstrap ,JavaScript ,ReactJs &Project Courses."
  }
];

export default function Certificates() {
  const { t } = useTranslation();
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % certificatesData.length);
    setIsZoomed(false);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + certificatesData.length) % certificatesData.length);
    setIsZoomed(false);
  };

  const closeModal = () => {
    setSelectedIdx(null);
    setIsZoomed(false);
  };

  return (
    <section id="certificates" className="relative py-24 min-h-screen bg-white dark:bg-transparent">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            {t('certificates.title')} <span className="text-gradient">{t('certificates.titleHighlight')}</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('certificates.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {certificatesData.map((cert, index) => (
            <CertificateCard key={index} {...cert} onView={() => setSelectedIdx(index)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 rounded-full p-2 transition"
            >
              <X size={24} />
            </button>

            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-10 text-white/70 hover:text-white bg-white/10 rounded-full p-3 transition"
            >
              <ChevronLeft size={32} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 md:right-10 text-white/70 hover:text-white bg-white/10 rounded-full p-3 transition"
            >
              <ChevronRight size={32} />
            </button>

            <div 
              className={`relative max-w-5xl w-full flex justify-center items-center transition-transform duration-300 ${isZoomed ? 'scale-125 md:scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`}
              onClick={(e) => { e.stopPropagation(); setIsZoomed(!isZoomed); }}
            >
              <img
                src={certificatesData[selectedIdx].image}
                alt={certificatesData[selectedIdx].title}
                className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl"
              />
              {!isZoomed && (
                <div className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full backdrop-blur-md pointer-events-none">
                  <ZoomIn size={20} />
                </div>
              )}
            </div>
            
            <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 text-center pointer-events-none bg-black/60 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 w-11/12 max-w-2xl shadow-2xl">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{certificatesData[selectedIdx].title}</h3>
              <div className="flex items-center justify-center gap-2 text-white/80 text-sm md:text-base mb-3">
                <span className="font-semibold">{certificatesData[selectedIdx].issuer}</span>
                <span>•</span>
                <span>{certificatesData[selectedIdx].date}</span>
              </div>
              <p className="text-white/70 text-sm line-clamp-3 md:line-clamp-none">{certificatesData[selectedIdx].description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
