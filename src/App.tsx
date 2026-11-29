import { useEffect, useRef, useState } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { MenuBar, Sidebar, TabBar } from "./components/Chrome";
import DioramaStage from "./components/DioramaStage";
import { PaletteProvider } from "./components/Palette";
import { MOBILE, useMedia, useSideInset } from "./lib/hooks";
import { TITLES, type ViewId } from "./lib/sections";
import Overview from "./views/Overview";
import Experience from "./views/Experience";
import Work from "./views/Work";
import { About, Contact, Lab, Skills } from "./views/Pages";

function Shell() {
  const mobile = useMedia(MOBILE);
  const inset = useSideInset();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [, first = "overview", sub] = pathname.split("/");
  const view = (first in TITLES ? first : "overview") as ViewId;
  const desk = view === "desktop" && !mobile;
  const [zoom, setZoom] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.className = `${desk ? "is-desktop" : "is-window"}${zoom ? " is-zoom" : ""}`;
  }, [desk, zoom]);

  useEffect(() => {
    document.title = `Khoa Le — ${TITLES[view]}`;
    mainRef.current?.scrollTo(0, 0);
    if (mobile) window.scrollTo(0, 0);
  }, [view, mobile, pathname]);

  // mobile list → detail: bring the chosen item's detail into view
  useEffect(() => {
    if (mobile && sub) document.getElementById("detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [mobile, sub]);

  return (
    <>
      {!mobile && <DioramaStage mode="wall" interactive={desk} insetLeft={inset} />}
      <MenuBar zoom={zoom} desktop={desk} onToggleZoom={() => {
        if (desk) navigate("/overview");
        setZoom((z) => !z);
      }} />
      <Sidebar />
      {/* empty area around the window = desktop: clicking it closes the window (macOS-style) */}
      <div className="win-wrap" onClick={(e) => { if (!mobile && e.target === e.currentTarget) navigate("/desktop"); }}>
        <div className="window" role="application">
          <div className="titlebar">
            <div className="lights">
              <button className="l-red" aria-label="Close window, show desktop" onClick={() => navigate("/desktop")} />
              <button className="l-yel" aria-label="Minimize to desktop" onClick={() => navigate("/desktop")} />
              <button className="l-grn" aria-label="Zoom window" onClick={() => setZoom((z) => !z)} />
            </div>
            <span className="path">Portfolio — <b>{TITLES[view === "desktop" ? "overview" : view]}</b></span>
          </div>
          <main className="main" ref={mainRef} tabIndex={-1}>
            <section className="view" key={view}>
              <Routes>
                <Route path="/" element={<Navigate to="/overview" replace />} />
                <Route path="/overview" element={<Overview mobile={mobile} />} />
                <Route path="/desktop" element={mobile ? <Navigate to="/overview" replace /> : <Overview mobile={false} />} />
                <Route path="/experience/:id?" element={<Experience />} />
                <Route path="/work/:id?" element={<Work />} />
                <Route path="/lab/:id?" element={<Lab />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/overview" replace />} />
              </Routes>
            </section>
          </main>
        </div>
      </div>
      <TabBar />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <PaletteProvider>
        <Shell />
      </PaletteProvider>
    </HashRouter>
  );
}
