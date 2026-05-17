// Root composition
const { useState, useEffect, useRef } = React;
const { motion: M, AnimatePresence: AP } = window.Motion;
const { Nav, Hero, Marquee, Capabilities } = window.SiteParts;
const { Manifesto, Work, Process, CTA, Footer } = window.SiteParts2;

const VIDEO_CANDIDATES = [
  // primary — coder typing
  "https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4",
  // fallback — abstract data
  "https://videos.pexels.com/video-files/3141207/3141207-hd_1920_1080_25fps.mp4",
];

function App() {
  const [muted] = useState(true);
  const [videoIdx, setVideoIdx] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onErr = () => setVideoIdx(i => Math.min(i + 1, VIDEO_CANDIDATES.length - 1));
    v.addEventListener("error", onErr);
    return () => v.removeEventListener("error", onErr);
  }, [videoIdx]);

  return (
    <main className="relative w-full min-h-[115vh] overflow-x-hidden flex flex-col items-center font-sans selection:bg-white/20 selection:text-white grain">
      {/* background video */}
      <video
        ref={videoRef}
        key={VIDEO_CANDIDATES[videoIdx]}
        src={VIDEO_CANDIDATES[videoIdx]}
        autoPlay
        loop
        muted={muted}
        playsInline
        poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80"
        className="fixed inset-0 w-full h-full object-cover z-0">
      </video>

      {/* tint */}
      <div className="fixed inset-0 video-tint z-0"></div>

      {/* content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <Nav />
        <Hero />
        <Marquee />
        <Capabilities />
        <Manifesto />
        <Work />
        <Process />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
