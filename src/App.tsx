import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Solutions from "@/pages/Solutions";
import Enquiry from "@/pages/Enquiry";
import Contact from "@/pages/Contact";

// Support direct clean-URL entry points on Vercel (e.g. /solutions -> /#/solutions)
if (typeof window !== "undefined" && /^https?:$/.test(window.location.protocol) && !window.location.hash) {
  const cleanPath = window.location.pathname.replace(/\/+$/, "");
  const knownRoutes = ["/about", "/solutions", "/enquiry", "/contact"];
  if (knownRoutes.includes(cleanPath)) {
    const targetHash = `#${cleanPath}${window.location.search}`;
    window.history.replaceState(null, "", `/${targetHash}`);
  }
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="enquiry" element={<Enquiry />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
