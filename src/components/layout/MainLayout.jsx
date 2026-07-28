import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Footer from "./Footer";
import Loader from "../../sections/Loader";
import Navbar from "./Navbar";
import Particles from "../../sections/Particles";
import { Toaster } from "../ui/sonner";
import ScrollProgress from "../ui/ScrollProgress";
import BackToTop from "../ui/BackToTop";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground transition-colors duration-300">
      <ScrollProgress />
      <Loader />
      <Particles />

      <Navbar />

      <main className="relative z-10 pt-[var(--nav-offset)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTop />
      <Toaster />
    </div>
  );
}