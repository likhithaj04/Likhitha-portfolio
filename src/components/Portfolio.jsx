import React, { useEffect, useRef, useState } from "react";
import { Newspaper } from "lucide-react";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";

// swap these with your own image imports
import resqheart from "../../src/assets/resQheart.png";
import likhitha from "../../src/assets/likhitha.jpeg";
import Inboxly from "../../src/assets/Inboxly.png"
import petAssistant from '../../src/assets/petAssistant.png'
import analyser from '../../src/assets/analyser.png'
import trackly from '../../src/assets/trackly.png'

const PROJECTS = [
 {
  id: "01",
  title: "Inboxly",
  kicker: "AI email assistant",
  blurb:
    "An intelligent inbox agent that connects with Gmail to organize emails, understand their priority, summarize important messages, and learn from email behaviour.",
  stack: ["React", "Node.js", "Gmail API", "AI"],
  link: "YOUR_URL",
  img: Inboxly,
},

{
  id: "02",
  title: "ResQHeart",
  kicker: "Pet welfare platform",
  blurb:
    "A platform built to support pet adoption and welfare, helping people find their fur companions while making it easier to support shelters and contribute through donations.",
  stack: ["React", "Node.js", "MongoDB", "Razorpay"],
  link: "YOUR_URL",
  img: resqheart,
},

{
  id: "03",
  title: "Pet Assistant",
  kicker: "RAG-powered pet assistant",
  blurb:
    "A retrieval-augmented AI assistant designed to provide reliable pet-care responses by combining a curated knowledge base with semantic search and an LLM.",
  stack: ["MERN", "LangChain", "Pinecone", "Ollama"],
  link: "YOUR_URL",
  img: petAssistant,
},

{
  id: "04",
  title: "Resume & LinkedIn Analyser",
  kicker: "Career intelligence tool",
  blurb:
    "A career-focused analyser that evaluates resumes and LinkedIn profiles to help identify strengths, gaps, and opportunities for improvement.",
  stack: ["React", "Node.js", "AI"],
  link: "YOUR_URL",
  img: analyser,
},

{
  id: "05",
  title: "Trackly",
  kicker: "Job application tracker",
  blurb:
    "A job tracking platform that helps keep applications organized, monitor application progress, and manage the job search from one place.",
  stack: ["React", "Node.js", "PostgreSQL"],
  link: "YOUR_URL",
  img: trackly,
},
];

const NAV_ITEMS = [
  { id: "home", label: "Home", section: "A" },
  { id: "about", label: "About", section: "B" },
  { id: "projects", label: "Projects", section: "C" },
  { id: "contact", label: "Contact", section: "D" },
];

const TICKER_ITEMS = [
  "BUILT WITH REACT AND A LOT OF COFFEE",
  "COMMITS PUSHED, BUGS SQUASHED",
  "RESPONSIVE ON EVERY SCREEN, TESTED ON MOST",
  "CLEAN CODE, NO SPAGHETTI",
  "OPEN TO FREELANCE AND FULL-TIME ROLES",
];

export default function Portfolio() {
  const scrollRef = useRef(null);
  const sectionRefs = useRef({});
  const [activeSection, setActiveSection] = useState("home");

  // watch which section is on screen so the nav can highlight it
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.dataset.id);
          }
        });
      },
      { root, threshold: 0.55 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative font-['Lexend']">
      {/* google fonts + a couple of animations tailwind doesn't ship with */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bevan&family=Lexend:wght@300;400;500;600;700;800&family=Special+Elite&display=swap');

        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker-scroll 26s linear infinite;
        }
      `}</style>

      {/* top nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#F2E8D3] border-b-[3px] border-double border-[#2A241C]">
        <div className="font-['Bevan'] text-lg flex items-center gap-2">
          <Newspaper size={20} /> The Likhitha Times
        </div>
        <div className="flex gap-5 font-['Special_Elite'] text-[12px] tracking-[1.5px] uppercase">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={
                activeSection === item.id
                  ? "text-[#BD3B23] relative"
                  : "text-[#55493A] hover:text-[#BD3B23]"
              }
            >
              <span className="text-[#BD3B23] opacity-70">
                {item.section} —{" "}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* scroll container holding all sections */}
      <div
        ref={scrollRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory bg-[#F2E8D3] text-[#2A241C]"
      >
        <div data-id="home" ref={(el) => (sectionRefs.current.home = el)}>
          <Home scrollToAbout={() => scrollToSection("about")} />
        </div>

        {/* newspaper ticker strip */}
        <div className="border-y-2 border-[#2A241C] bg-[#BD3B23] text-[#F2E8D3] overflow-hidden whitespace-nowrap py-2">
          <div className="inline-flex ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, i) => (
              <span
                key={i}
                className="font-['Special_Elite'] text-[13px] tracking-[2px] uppercase px-6 flex items-center gap-4"
              >
                {text} <span className="opacity-70">★</span>
              </span>
            ))}
          </div>
        </div>

        <div data-id="about" ref={(el) => (sectionRefs.current.about = el)}>
          <About photo={likhitha} />
        </div>

        <div
          data-id="projects"
          ref={(el) => (sectionRefs.current.projects = el)}
        >
          <Projects projects={PROJECTS} />
        </div>
 <div className="border-y-2 border-[#2A241C] bg-[#BD3B23] text-[#F2E8D3] overflow-hidden whitespace-nowrap py-2">
          <div className="inline-flex ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, i) => (
              <span
                key={i}
                className="font-['Special_Elite'] text-[13px] tracking-[2px] uppercase px-6 flex items-center gap-4"
              >
                {text} <span className="opacity-70">★</span>
              </span>
            ))}
          </div>
        </div>
        <div
          data-id="contact"
          ref={(el) => (sectionRefs.current.contact = el)}
        >
          <Contact email="likhitha04j@gmail.com" />
        </div>
      </div>
    </div>
  );
}



