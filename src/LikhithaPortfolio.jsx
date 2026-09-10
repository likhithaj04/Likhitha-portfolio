// import React, { useEffect, useRef, useState } from "react";
// import { Mail, ArrowDown, ArrowUpRight,  Newspaper, Quote } from "lucide-react";
// import atlier from '../src/assets/atlier.png'
// import resqheart from '../src/assets/resQheart.png'
// import likhitha from '../src/assets/likhitha.jpeg'

// const PROJECTS = [
//   {
//     id: "01",
//     title: "Atlier",
//     kicker: "A demo boutique",
//     blurb: "A demo web design of a boutique with the designs, contacts and a perfect place for your customers to browse",
//     stack: ["React", "Node"],
//     link: "https://atlier-ten.vercel.app/",
//     rotate: -3,
//     img:atlier
//   },
//   {
//     id: "02",
//     title: "Rescue Heart",
//     kicker: "Pet welfare system",
//     blurb: "A pet welfare system whereyou can look for your  fur partner also donate and help thier next meal",
//     stack: ["Next.js", "Shopify"],
//     link: "https://res-q-heart.vercel.app/",
//     rotate: 2,
//     img:resqheart
//   },
//   // {
//   //   id: "03",
//   //   title: "Project Three",
//   //   kicker: "Brand Site",
//   //   blurb: "Placeholder blurb — swap in a one-line summary of what you built and the result it drove for the client.",
//   //   stack: ["Webflow", "GSAP"],
//   //   link: "#",
//   //   rotate: -2,
//   // },
//   // {
//   //   id: "04",
//   //   title: "Project Four",
//   //   kicker: "Web App",
//   //   blurb: "Placeholder blurb — swap in a one-line summary of what you built and the result it drove for the client.",
//   //   stack: ["React", "Firebase"],
//   //   link: "#",
//   //   rotate: 3,
//   // },
// ];

// // EDIT: your headline stats.
// // const STATS = [
// //   { n: "3+", l: "Years Freelancing" },
// //   { n: "20+", l: "Projects Shipped" },
// //   { n: "10+", l: "Industries Served" },
// //   { n: "100%", l: "Handshake Deals Kept" },
// // ];

// const NAV = [
//   { id: "home", label: "Home", section: "A" },
//   { id: "about", label: "About", section: "B" },
//   { id: "projects", label: "Projects", section: "C" },
//   { id: "contact", label: "Contact", section: "D" },
// ];

// const TICKER_ITEMS = [
//   "WEBSITES THAT WORK OVERTIME",
//   "DIGITAL PRODUCTS, PRINTED FRESH DAILY",
//   "NO TEMPLATES, NO STOCK COPY",
//   "BUSINESSES MAKE HEADLINES HERE",
//   "FROM BRIEF TO BROWSER IN RECORD TIME",
// ];

// function useInView(threshold = 0.35) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setInView(true);
//       },
//       { threshold }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// export default function LikhithaPortfolio() {
//   const containerRef = useRef(null);
//   const sectionRefs = useRef({});
//   const [active, setActive] = useState("home");

//   useEffect(() => {
//     const root = containerRef.current;
//     if (!root) return;
//     const obs = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((e) => {
//           if (e.isIntersecting) setActive(e.target.dataset.id);
//         });
//       },
//       { root, threshold: 0.55 }
//     );
//     Object.values(sectionRefs.current).forEach((el) => el && obs.observe(el));
//     return () => obs.disconnect();
//   }, []);

//   const scrollTo = (id) => {
//     sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
//   };

//   const [heroRef, heroIn] = useInView(0.2);
//   const [aboutRef, aboutIn] = useInView(0.25);
//   const [projRef, projIn] = useInView(0.15);
//   const [contactRef, contactIn] = useInView(0.25);

//   return (
//     <div className="ltimes-root">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bevan&family=Lexend:wght@300;400;500;600;700;800&family=Special+Elite&display=swap');

//         .ltimes-root {
//           --paper: #F2E8D3;
//           --paper-alt: #E9DBB8;
//           --card: #FBF5E6;
//           --ink: #2A241C;
//           --ink-soft: #55493A;
//           --red: #BD3B23;
//           --blue: #2C5A78;
//           --mustard: #D89B2A;
//           --rule: #B5A279;
//           --rule-soft: #CBBB93;
//           font-family: 'Lexend', sans-serif;
//           color: var(--ink);
//           position: relative;
//         }
//         .ltimes-root * { box-sizing: border-box; }

//         .ltimes-scroll {
//           height: 100vh;
//           overflow-y: scroll;
//           scroll-snap-type: y mandatory;
//           scroll-behavior: smooth;
//           background: var(--paper);
//           position: relative;
//         }
//         .ltimes-scroll::-webkit-scrollbar { width: 0; }

//         .ltimes-scroll::before {
//           content: "";
//           position: fixed;
//           inset: 0;
//           pointer-events: none;
//           z-index: 1;
//           opacity: 0.5;
//           mix-blend-mode: multiply;
//           background-image:
//             radial-gradient(circle at 20% 30%, rgba(0,0,0,0.03) 0, transparent 40%),
//             radial-gradient(circle at 80% 70%, rgba(0,0,0,0.035) 0, transparent 45%),
//             repeating-linear-gradient(0deg, rgba(120,100,60,0.035) 0px, transparent 1px, transparent 2px, rgba(120,100,60,0.02) 3px);
//         }

//         .ltimes-section {
//           min-height: 100vh;
//           scroll-snap-align: start;
//           scroll-snap-stop: always;
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           padding: 90px 6vw 60px;
//         }

//         /* ---------- NAV ---------- */
//         .ltimes-nav {
//           position: fixed;
//           top: 0; left: 0; right: 0;
//           z-index: 50;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 16px 6vw;
//           background: var(--paper);
//           border-bottom: 3px double var(--ink);
//         }
//         .ltimes-nav-brand {
//           font-family: 'Bevan', serif;
//           font-size: 20px;
//           letter-spacing: 0.5px;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: var(--ink);
//         }
//         .ltimes-nav-links {
//           display: flex;
//           gap: 28px;
//           font-family: 'Special Elite', monospace;
//           font-size: 12px;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//         }
//         .ltimes-nav-links button {
//           background: none;
//           border: none;
//           cursor: pointer;
//           color: var(--ink-soft);
//           padding: 4px 2px;
//           position: relative;
//           transition: color 0.25s ease;
//         }
//         .ltimes-nav-links button::before {
//           content: attr(data-sec) " — ";
//           color: var(--red);
//           opacity: 0.7;
//         }
//         .ltimes-nav-links button.active { color: var(--red); }
//         .ltimes-nav-links button.active::after {
//           content: "";
//           position: absolute;
//           left: 0; right: 0; bottom: -5px;
//           height: 2px;
//           background: var(--red);
//         }
//         @media (max-width: 760px) {
//           .ltimes-nav-links { gap: 14px; font-size: 10px; }
//           .ltimes-nav-brand { font-size: 15px; }
//         }

//         /* ---------- TICKER ---------- */
//         .ltimes-ticker {
//           border-top: 2px solid var(--ink);
//           border-bottom: 2px solid var(--ink);
//           background: var(--red);
//           color: var(--paper);
//           overflow: hidden;
//           white-space: nowrap;
//           padding: 10px 0;
//         }
//         .ltimes-ticker-track {
//           display: inline-flex;
//           animation: ticker 26s linear infinite;
//         }
//         .ltimes-ticker-item {
//           font-family: 'Special Elite', monospace;
//           font-size: 13px;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           padding: 0 22px;
//           display: inline-flex;
//           align-items: center;
//           gap: 22px;
//         }
//         .ltimes-ticker-item::after { content: "★"; opacity: 0.7; }
//         @keyframes ticker {
//           from { transform: translateX(0); }
//           to { transform: translateX(-50%); }
//         }

//         /* ---------- HOME ---------- */
//         .ltimes-home { padding-top: 130px; align-items: center; text-align: center; }
//         .ltimes-dateline {
//           font-family: 'Special Elite', monospace;
//           font-size: 12px;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           color: var(--ink-soft);
//           display: flex;
//           gap: 18px;
//           justify-content: center;
//           margin-bottom: 14px;
//         }
//         .ltimes-masthead {
//           font-family: 'Bevan', serif;
//           font-size: clamp(42px, 9vw, 108px);
//           line-height: 0.95;
//           letter-spacing: -1px;
//           margin: 6px 0 10px;
//         }
//         .ltimes-masthead span {
//           display: inline-block;
//           opacity: 0;
//           transform: translateY(30px) rotate(-2deg);
//           animation: pressPrint 0.6s cubic-bezier(.2,.8,.2,1) forwards;
//         }
//         @keyframes pressPrint {
//           to { opacity: 1; transform: translateY(0) rotate(0); }
//         }
//         .ltimes-rule {
//           width: 100%;
//           max-width: 640px;
//           height: 3px;
//           background: repeating-linear-gradient(90deg, var(--ink) 0 10px, transparent 10px 14px);
//           margin: 18px auto;
//           opacity: 0;
//         }
//         .ltimes-home.in .ltimes-rule { animation: fadeIn 0.8s ease 0.9s forwards; }
//         @keyframes fadeIn { to { opacity: 1; } }

//         .ltimes-subhead {
//           font-size: clamp(16px, 2.2vw, 22px);
//           max-width: 620px;
//           margin: 0 auto 30px;
//           color: var(--ink-soft);
//           font-weight: 300;
//           opacity: 0;
//         }
//         .ltimes-home.in .ltimes-subhead { animation: riseIn 0.7s ease 1.1s forwards; }
//         @keyframes riseIn { from { opacity: 0; transform: translateY(14px);} to { opacity: 1; transform: translateY(0);} }

//         .ltimes-cta {
//           font-family: 'Special Elite', monospace;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           font-size: 13px;
//           background: var(--ink);
//           color: var(--paper);
//           border: none;
//           padding: 14px 26px;
//           border-radius: 2px;
//           cursor: pointer;
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           transition: transform 0.25s ease, background 0.25s ease;
//           opacity: 0;
//         }
//         .ltimes-home.in .ltimes-cta { animation: riseIn 0.7s ease 1.3s forwards; }
//         .ltimes-cta:hover { background: var(--red); transform: translateY(-3px) rotate(-1deg); }
//         .ltimes-cta svg { animation: bounceDown 1.6s ease-in-out infinite; }
//         @keyframes bounceDown { 0%,100%{transform:translateY(0);} 50%{transform:translateY(5px);} }

//         .ltimes-stamp {
//           position: absolute;
//           top: 130px;
//           right: 6vw;
//           border: 3px solid var(--blue);
//           color: var(--blue);
//           border-radius: 50%;
//           width: 108px; height: 108px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           text-align: center;
//           font-family: 'Special Elite', monospace;
//           font-size: 11px;
//           letter-spacing: 1px;
//           text-transform: uppercase;
//           transform: rotate(14deg);
//           opacity: 0.85;
//         }
//         @media (max-width: 760px) { .ltimes-stamp { display: none; } }

//         /* ---------- SECTION LABEL ---------- */
//         .ltimes-eyebrow {
//           font-family: 'Bevan', serif;
//           font-size: 13px;
//           letter-spacing: 3px;
//           text-transform: uppercase;
//           color: var(--red);
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           margin-bottom: 8px;
//         }
//         .ltimes-eyebrow::before {
//           content: "";
//           width: 34px; height: 2px;
//           background: var(--red);
//         }
//         .ltimes-h2 {
//           font-family: 'Bevan', serif;
//           font-size: clamp(32px, 5vw, 56px);
//           margin: 0 0 26px;
//           line-height: 1.05;
//         }

//         /* ---------- ABOUT ---------- */
//         .ltimes-about-grid {
//           display: grid;
//           grid-template-columns: 1.15fr 0.85fr;
//           gap: 60px;
//           max-width: 1140px;
//           margin: 0 auto;
//           align-items: start;
//           opacity: 0;
//           transform: translateY(30px);
//         }
//         .ltimes-about.in .ltimes-about-grid { animation: riseIn 0.8s ease 0.15s forwards; }
//         @media (max-width: 860px) { .ltimes-about-grid { grid-template-columns: 1fr; } }

//         .ltimes-dropcap::first-letter {
//           font-family: 'Bevan', serif;
//           font-size: 64px;
//           float: left;
//           line-height: 0.8;
//           padding: 6px 10px 0 0;
//           color: var(--red);
//         }
//         .ltimes-about-col p {
//           font-size: 17px;
//           line-height: 1.75;
//           color: var(--ink-soft);
//           margin-bottom: 18px;
//         }
//         .ltimes-pull {
//           border-left: 4px solid var(--mustard);
//           padding: 4px 0 4px 18px;
//           font-family: 'Special Elite', monospace;
//           font-size: 15px;
//           color: var(--ink);
//           margin: 26px 0;
//         }

//         .ltimes-polaroid {
//           background: var(--card);
//           border: 1px solid var(--rule-soft);
//           box-shadow: 0 10px 24px rgba(40,30,10,0.16);
//           padding: 14px 14px 46px;
//           transform: rotate(-4deg);
//           width: 220px;
//           margin: 0 auto 28px;
//           position: relative;
//         }
//         .ltimes-polaroid::before {
//           content: "";
//           position: absolute;
//           top: -14px; left: 50%;
//           transform: translateX(-50%) rotate(-6deg);
//           width: 70px; height: 22px;
//           background: rgba(216,155,42,0.55);
//         }
//         .ltimes-polaroid-face {
//           width: 100%;
//           aspect-ratio: 1;
//           background: linear-gradient(135deg, var(--blue), var(--ink));
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-family: 'Bevan', serif;
//           font-size: 62px;
//           color: var(--paper);
//         }
//         .ltimes-polaroid-cap {
//           text-align: center;
//           font-family: 'Special Elite', monospace;
//           font-size: 11px;
//           letter-spacing: 1px;
//           margin-top: 10px;
//           color: var(--ink-soft);
//         }

//         .ltimes-facts {
//           background: var(--card);
//           border: 1px solid var(--rule-soft);
//           padding: 22px;
//         }
//         .ltimes-facts h3 {
//           font-family: 'Bevan', serif;
//           font-size: 15px;
//           letter-spacing: 1.5px;
//           margin: 0 0 14px;
//           border-bottom: 2px solid var(--ink);
//           padding-bottom: 10px;
//         }
//         .ltimes-stat-row {
//           display: flex;
//           justify-content: space-between;
//           padding: 10px 0;
//           border-bottom: 1px dashed var(--rule);
//           font-family: 'Special Elite', monospace;
//           font-size: 12px;
//           letter-spacing: 0.5px;
//         }
//         .ltimes-stat-row:last-child { border-bottom: none; }
//         .ltimes-stat-row b { font-family: 'Bevan', serif; color: var(--red); font-size: 18px; }

//         /* ---------- PROJECTS ---------- */
//         .ltimes-projects-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 34px 40px;
//           max-width: 1140px;
//           margin: 0 auto;
//           width: 100%;
//         }
//         @media (max-width: 760px) { .ltimes-projects-grid { grid-template-columns: 1fr; } }

//         .ltimes-card {
//           background: var(--card);
//           border: 1px solid var(--rule-soft);
//           box-shadow: 0 8px 18px rgba(40,30,10,0.12);
//           padding: 24px 22px 22px;
//           position: relative;
//           opacity: 0;
//           transform: translateY(40px) rotate(0deg);
//           transition: transform 0.35s ease, box-shadow 0.35s ease;
//         }
//         .ltimes-projects.in .ltimes-card {
//           animation: cardIn 0.6s ease forwards;
//         }
//         @keyframes cardIn {
//           to { opacity: 1; transform: translateY(0) rotate(var(--rot)); }
//         }
//         .ltimes-card:hover {
//           transform: translateY(-8px) rotate(0deg) scale(1.015);
//           box-shadow: 0 18px 30px rgba(40,30,10,0.22);
//           z-index: 5;
//         }
//         .ltimes-card::before {
//           content: "";
//           position: absolute;
//           top: -10px; left: 28px;
//           width: 54px; height: 18px;
//           background: rgba(44,90,120,0.35);
//           transform: rotate(-3deg);
//         }
//         .ltimes-card-top {
//           display: flex;
//           justify-content: space-between;
//           align-items: baseline;
//           font-family: 'Special Elite', monospace;
//           font-size: 11px;
//           text-transform: uppercase;
//           letter-spacing: 1.5px;
//           color: var(--red);
//           margin-bottom: 10px;
//         }
//         .ltimes-card h3 {
//           font-family: 'Bevan', serif;
//           font-size: 24px;
//           margin: 0 0 10px;
//         }
//         .ltimes-card p {
//           color: var(--ink-soft);
//           font-size: 14.5px;
//           line-height: 1.6;
//           margin: 0 0 16px;
//         }
//         .ltimes-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
//         .ltimes-tag {
//           font-family: 'Special Elite', monospace;
//           font-size: 10px;
//           letter-spacing: 0.5px;
//           text-transform: uppercase;
//           border: 1px solid var(--ink);
//           padding: 3px 8px;
//           color: var(--ink-soft);
//         }
//         .ltimes-card-link {
//           font-family: 'Special Elite', monospace;
//           font-size: 12px;
//           letter-spacing: 1px;
//           text-transform: uppercase;
//           color: var(--blue);
//           text-decoration: none;
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//         }
//         .ltimes-card-link:hover { color: var(--red); }

//         /* ---------- CONTACT ---------- */
//         .ltimes-contact-wrap {
//           max-width: 720px;
//           margin: 0 auto;
//           text-align: center;
//           opacity: 0;
//           transform: translateY(30px);
//         }
//         .ltimes-contact.in .ltimes-contact-wrap { animation: riseIn 0.8s ease 0.1s forwards; }
//         .ltimes-contact-box {
//           border: 2px solid var(--ink);
//           padding: 44px 36px;
//           background: var(--card);
//           position: relative;
//         }
//         .ltimes-contact-box::before, .ltimes-contact-box::after {
//           content: "★ ★ ★";
//           display: block;
//           color: var(--mustard);
//           font-size: 12px;
//           letter-spacing: 8px;
//           margin-bottom: 14px;
//         }
//         .ltimes-contact-box::after { margin-top: 18px; margin-bottom: 0; }
//         .ltimes-mail {
//           font-family: 'Bevan', serif;
//           font-size: clamp(20px, 3.4vw, 30px);
//           color: var(--ink);
//           text-decoration: none;
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           border-bottom: 3px solid var(--red);
//           padding-bottom: 6px;
//           margin: 18px 0 26px;
//           transition: color 0.25s ease;
//         }
//         .ltimes-mail:hover { color: var(--red); }
//         .ltimes-socials { display: flex; gap: 18px; justify-content: center; margin-top: 8px; }
//         .ltimes-socials a {
//           color: var(--ink);
//           border: 1px solid var(--ink);
//           width: 40px; height: 40px;
//           border-radius: 50%;
//           display: flex; align-items: center; justify-content: center;
//           transition: all 0.25s ease;
//         }
//         .ltimes-socials a:hover { background: var(--red); color: var(--paper); border-color: var(--red); transform: translateY(-3px) rotate(-8deg); }

//         .ltimes-footer {
//           margin-top: 46px;
//           text-align: center;
//           font-family: 'Special Elite', monospace;
//           font-size: 11px;
//           letter-spacing: 1px;
//           color: var(--ink-soft);
//         }
//       `}</style>

//       <nav className="ltimes-nav">
//         <div className="ltimes-nav-brand">
//           <Newspaper size={20} /> The Likhitha Times
//         </div>
//         <div className="ltimes-nav-links">
//           {NAV.map((n) => (
//             <button
//               key={n.id}
//               data-sec={n.section}
//               className={active === n.id ? "active" : ""}
//               onClick={() => scrollTo(n.id)}
//             >
//               {n.label}
//             </button>
//           ))}
//         </div>
//       </nav>

//       <div className="ltimes-scroll" ref={containerRef}>
//         {/* HOME */}
//         <section
//           id="home"
//           data-id="home"
//           ref={(el) => (sectionRefs.current.home = el)}
//           className={`ltimes-section ltimes-home ${heroIn ? "in" : ""}`}
//         >
//           <div ref={heroRef}>
//             <div className="ltimes-dateline">
//               <span>Bengaluru Edition</span>
//               <span>•</span>
//               <span>Issue No. 01</span>
//               <span>•</span>
//               <span>Est. 2023</span>
//             </div>
//             <h1 className="ltimes-masthead" aria-label="The Likhitha Times">
//               {"THE LIKHITHA TIMES".split("").map((ch, i) => (
//                 <span key={i} style={{ animationDelay: `${0.25 + i * 0.035}s` }}>
//                   {ch === " " ? "\u00A0" : ch}
//                 </span>
//               ))}
//             </h1>
//             <div className="ltimes-rule" />
//             <p className="ltimes-subhead">
//             I’m a web developer who builds modern, responsive, and user-focused websites and web applications. I enjoy turning ideas into practical digital experiences that are fast, intuitive, and built to make a real impact.

//             </p>
//             <button className="ltimes-cta" onClick={() => scrollTo("about")}>
//               Read the full story <ArrowDown size={16} />
//             </button>
//             <div className="ltimes-stamp">Approved for Launch</div>
//           </div>
//         </section>

//         <div className="ltimes-ticker">
//           <div className="ltimes-ticker-track">
//             {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
//               <span className="ltimes-ticker-item" key={i}>{t}</span>
//             ))}
//           </div>
//         </div>

//         {/* ABOUT */}
//         <section
//           id="about"
//           data-id="about"
//           ref={(el) => (sectionRefs.current.about = el)}
//           className={`ltimes-section ltimes-about ${aboutIn ? "in" : ""}`}
//         >
//           <div ref={aboutRef} style={{ width: "100%" }}>
//             <div className="ltimes-eyebrow">Section B — Profile</div>
//             <h2 className="ltimes-h2">About the Developer</h2>
//             <div className="ltimes-about-grid">
//               <div className="ltimes-about-col">
//                 <p className="ltimes-dropcap">
//                   Likhitha is a web developer who enjoys turning ideas into modern, functional, and user-friendly digital experiences. 
//                   From designing the interface to building the backend, she likes understanding how each piece works together to create a product that is both useful and enjoyable to use.
//                 </p>
//                 <div className="ltimes-pull">
//                   <Quote size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
// "Good software should be simple to use and thoughtful underneath."                </div>
//                 <p>
//                  Her work ranges from responsive websites and business platforms to full-stack web applications and AI-powered projects.
//                   She focuses on writing clean code, solving problems thoughtfully, and continuously learning new technologies to build better digital products.
//                 </p>
//               </div>
//               <div>
//                 <div className="ltimes-polaroid">
//                   <div className="ltimes-polaroid-face">
//                     <img src={likhitha} style={{height:"250px",width:"300px"}}></img>
//                   </div>
//                   <div className="ltimes-polaroid-cap">Likhitha, at the press</div>
//                 </div>
//                 <div className="ltimes-facts">
//                   <h3>By the Numbers</h3>
//                   {/* {STATS.map((s) => (
//                     <div className="ltimes-stat-row" key={s.l}>
//                       <span>{s.l}</span>
//                       <b>{s.n}</b>
//                     </div>
//                   ))} */}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* PROJECTS */}
//         <section
//           id="projects"
//           data-id="projects"
//           ref={(el) => (sectionRefs.current.projects = el)}
//           className={`ltimes-section ltimes-projects ${projIn ? "in" : ""}`}
//         >
//           <div ref={projRef} style={{ width: "100%" }}>
//             <div className="ltimes-eyebrow">Section C — Headlines</div>
//             <h2 className="ltimes-h2">Front Page Projects</h2>
//             <div className="ltimes-projects-grid">
//               {PROJECTS.map((p, i) => (
//                 <div
//                   className="ltimes-card"
//                   key={p.id}
//                   style={{ "--rot": `${p.rotate}deg`, animationDelay: `${i * 0.12}s` }}
//                 >
//                   <div className="ltimes-card-top">
//                     <span>No. {p.id}</span>
//                     <span>{p.kicker}</span>
//                   </div>
//                   <img src={p.img} style={{height:"250px",width:"600px"}}></img>
//                   <h3>{p.title}</h3>
//                   <p>{p.blurb}</p>
//                   <div className="ltimes-tags">
//                     {p.stack.map((t) => (
//                       <span className="ltimes-tag" key={t}>{t}</span>
//                     ))}
//                   </div>
//                   <a className="ltimes-card-link" href={p.link}>
//                     Read the story <ArrowUpRight size={14} />
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* CONTACT */}
//         <section
//           id="contact"
//           data-id="contact"
//           ref={(el) => (sectionRefs.current.contact = el)}
//           className={`ltimes-section ltimes-contact ${contactIn ? "in" : ""}`}
//         >
//           <div ref={contactRef} className="ltimes-contact-wrap">
//             <div className="ltimes-eyebrow" style={{ justifyContent: "center" }}>Section D — Want Ads</div>
//             <h2 className="ltimes-h2">Got a Story Worth Telling?</h2>
//             <div className="ltimes-contact-box">
//               <p style={{ color: "var(--ink-soft)", fontSize: 15, margin: 0 }}>
//                 WANTED: a business ready to launch, rebuild, or finally fix that
//                 website. Inquire within.
//               </p>
//               <a className="ltimes-mail" href="mailto:likhitha04j@gmail.com">
//                 <Mail size={22} /> likhitha04j@gmail.com
//               </a>
//               {/* <div className="ltimes-socials">
//                 <a href="#" aria-label="GitHub"><Github size={18} /></a>
//                 <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
//                 <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
//               </div> */}
//             </div>
//             <div className="ltimes-footer">
//               © {new Date().getFullYear()} The Likhitha Times — Printed Digitally, Delivered Daily.
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }
