import React from "react";
import { ArrowDown } from "lucide-react";

// props coming from the parent:
// scrollToAbout -> function that scrolls down to the About section
// sectionRef -> ref callback so the parent can track when this section is visible
export default function Home({ scrollToAbout, sectionRef }) {
  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen snap-start flex flex-col justify-center px-6 md:px-12 pt-32 pb-16 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
              
              <div className="bg-[#cec5ae] border-2 border-dashed border-[#2A241C] px-4 py-3 mb-5 rotate-[-4deg] shadow-md font-['Special_Elite'] text-[10px] uppercase tracking-wide text-[#2A241C] w-32 text-center z-20">
          <p>Bengaluru</p>
          <p>Edition</p>
          <div className="border-t border-dashed border-[#2A241C] mt-1 pt-1">
            <p>Issue No. 01</p>
            <p>Est. 2023</p>
          </div>
        </div>
        {/* dateline + big headline, underlined with a rule like a front page */}
        <div className="border-b-2 border-[#2A241C] pb-6 mb-8">
         
          <h1 className="font-['Bevan'] uppercase text-[#2A241C] text-[56px] md:text-[120px] leading-[0.85] tracking-tight">
            Likhitha
          </h1>
        </div>

        {/* three column newspaper layout: tagline / body copy / stamp */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-8 md:gap-0">
          {/* left column */}
          <div className="border-b-2 md:border-b-0 md:border-r-2 border-[#2A241C] pb-6 md:pb-0 md:pr-8 flex flex-col justify-between">
            <p className="font-['Bevan'] uppercase text-2xl leading-tight text-[#2A241C]">
              Ideas
              <br />
              Into
              <br />
              Impact
            </p>
            <svg
              width="70"
              height="20"
              viewBox="0 0 70 20"
              className="mt-4 text-[#2A241C]"
            >
              <path
                d="M2 14 C 15 4, 25 18, 38 8 S 60 4, 68 12"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* middle column - body copy */}
          <div className="border-b-2 md:border-b-0 border-[#2A241C] pb-6 md:pb-0 md:px-8 flex items-center">
            <p className="text-base md:text-lg text-[#2A241C] leading-relaxed">
              I'm a web developer who builds modern, responsive, and
              user-focused websites and web applications. I enjoy turning
              ideas into practical digital experiences that are fast,
              intuitive, and built to make a real impact.
            </p>
          </div>

          {/* right column - stamp and tagline */}
          <div className="md:border-l-2 border-[#2A241C] md:pl-8 flex flex-col items-center md:items-end justify-between gap-6">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-[#2A241C] flex items-center justify-center text-center text-[10px] font-['Special_Elite'] uppercase tracking-wide text-[#2A241C] rotate-[-8deg] p-3">
              Approved for Launch
            </div>
            <p className="text-[10px] tracking-[2px] uppercase font-['Special_Elite'] text-[#2A241C] text-center md:text-right">
              Good Things
              <br />
              Take Code
            </p>
          </div>
        </div>

        {/* cta stays, tucked under the front page layout */}
        <div className="flex justify-center md:justify-start mt-10">
          <button
            onClick={scrollToAbout}
            className="font-['Special_Elite'] uppercase tracking-[1.5px] text-[13px] bg-[#2A241C] text-[#F2E8D3] px-6 py-3 rounded-sm flex items-center gap-2 hover:bg-[#BD3B23] hover:-translate-y-1 transition-all duration-300"
          >
            Read the full story
            <ArrowDown size={16} className="animate-bounce" />
          </button>
        </div>
      </div>
       <div className="hidden lg:block absolute bottom-16 left-10 bg-[#dad0ad] shadow-md px-4 py-3 rotate-[-6deg] text-left text-[11px] font-['Special_Elite'] text-[#2A241C] w-60">
        <p className="mb-1 font-bold">TODAY'S FORECAST</p>
        <p>100% chance of new ideas ☕</p>
      </div>
    </section>
  );
}