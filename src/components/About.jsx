import React from "react";
import { Quote } from "lucide-react";

// props coming from the parent:
// photo -> imported image for the polaroid
// sectionRef -> ref callback so the parent can track when this section is visible
export default function About({ photo, sectionRef }) {
  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen snap-start flex flex-col justify-center px-6 py-24 relative"
    >
      <div className="flex items-center gap-3 text-[#BD3B23] font-['Bevan'] text-[13px] tracking-[3px] uppercase mb-2">
        <span className="w-8 h-[2px] bg-[#BD3B23]" />
        Section B — Profile
      </div>
      <h2 className="font-['Bevan'] text-[32px] md:text-[52px] mb-8">
        About the Developer
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-14 max-w-5xl mx-auto items-start w-full">
        {/* left column - text */}
        <div>
          <p className="text-[17px] leading-relaxed text-[#55493A] mb-5 first-letter:font-['Bevan'] first-letter:text-[60px] first-letter:text-[#BD3B23] first-letter:float-left first-letter:mr-2 first-letter:leading-[0.8]">
            Likhitha is a web developer who enjoys turning ideas into modern,
            functional, and user-friendly digital experiences. From
            designing the interface to building the backend, I like
            understanding how each piece works together to create a product
            that is both useful and enjoyable to use.
          </p>

          <div className="border-l-4 border-[#D89B2A] pl-4 py-1 font-['Special_Elite'] text-[15px] my-6">
            <Quote size={14} className="inline-block mr-2 -mt-1" />
            "Good software should be simple to use and thoughtful underneath."
          </div>

          <p className="text-[17px] leading-relaxed text-[#55493A]">
            My work ranges from responsive websites and business platforms
            to full-stack web applications and AI-powered projects. I
            focus on writing clean code, solving problems thoughtfully, and
            continuously learning new technologies to build better digital
            products.
          </p>
        </div>

        {/* right column - photo and facts */}
        <div>
          <div className="bg-[#FBF5E6] border border-[#CBBB93] shadow-lg px-3 pt-3 pb-10 rotate-[-4deg] w-56 mx-auto mb-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-6 w-16 h-5 bg-[#D89B2A]/50" />
            <img
              src={photo}
              alt="Likhitha"
              className="w-full aspect-square object-cover"
            />
            <p className="text-center font-['Special_Elite'] text-[11px] text-[#55493A] mt-2">
              Likhitha, at the press
            </p>
          </div>

          <div className="bg-[#FBF5E6] border border-[#CBBB93] p-5">
            <h3 className="font-['Bevan'] text-[15px] tracking-wide border-b-2 border-[#2A241C] pb-2 mb-3">
              Reporter's Notebook
            </h3>
            <div className="flex justify-between border-b border-dashed border-[#B5A279] py-2 text-[12px] font-['Special_Elite']">
              <span>Based in</span>
              <b className="font-['Bevan'] text-[#BD3B23] text-base">Bengaluru</b>
            </div>
            <div className="flex justify-between border-b border-dashed border-[#B5A279] py-2 text-[12px] font-['Special_Elite']">
              <span>Focus</span>
              <b className="font-['Bevan'] text-[#BD3B23] text-base">Full-Stack</b>
            </div>
            <div className="flex justify-between py-2 text-[12px] font-['Special_Elite']">
              <span>Currently</span>
              <b className="font-['Bevan'] text-[#BD3B23] text-base">Learning AI tools</b>
            </div>
          </div>

          {/* sticky note */}
          <div className="hidden md:block bg-[#FFE58A] shadow-md px-4 py-3 rotate-[5deg] text-left text-[11px] font-['Special_Elite'] text-[#2A241C] w-40 mt-6 ml-6">
            Fun fact: I debug better with chai in hand 🍵
          </div>
        </div>
      </div>
    </section>
  );
}