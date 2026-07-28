import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Loader from "../sections/Loader";

const Home = lazy(() => import("../pages/Home"));
const ProjectDetail = lazy(() => import("../pages/ProjectDetail"));

export default function AppRouter() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          {/* Redirects for legacy links */}
          <Route path="work" element={<Navigate to="/#work" replace />} />
          <Route path="projects" element={<Navigate to="/#projects" replace />} />
          <Route path="skills" element={<Navigate to="/#skills" replace />} />
          <Route path="experience" element={<Navigate to="/#experience" replace />} />
          <Route path="certificates" element={<Navigate to="/#certificates" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}