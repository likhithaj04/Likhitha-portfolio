import React from "react";
import { ArrowUpRight } from "lucide-react";

// props coming from the parent:
// projects -> array of project objects { id, title, kicker, blurb, stack, link, img }
// sectionRef -> ref callback so the parent can track when this section is visible
export default function Projects({ projects, sectionRef }) {
  return (
    <section
      id="projects"
      ref={sectionRef}
      className="min-h-screen snap-start flex flex-col justify-center px-6 py-24 relative"
    >
      <div className="flex items-center gap-3 text-[#BD3B23] font-['Bevan'] text-[13px] tracking-[3px] uppercase mb-2">
        <span className="w-8 h-[2px] bg-[#BD3B23]" />
        Section C — Headlines
      </div>
      <h2 className="font-['Bevan'] text-[32px] md:text-[52px] mb-8">
        Front Page Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-[#FBF5E6] border border-[#CBBB93] shadow-md p-6 relative hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            {/* little tape effect */}
            <div className="absolute -top-2 left-7 w-14 h-4 bg-[#2C5A78]/35 -rotate-3" />

            <div className="flex justify-between items-baseline text-[#BD3B23] font-['Special_Elite'] text-[11px] uppercase tracking-[1.5px] mb-3">
              <span>No. {p.id}</span>
              <span>{p.kicker}</span>
            </div>

            <img
              src={p.img}
              alt={p.title}
              className="w-full h-[220px] object-cover mb-4"
            />

            <h3 className="font-['Bevan'] text-2xl mb-2">{p.title}</h3>
            <p className="text-[#55493A] text-[14.5px] leading-relaxed mb-4">
              {p.blurb}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="font-['Special_Elite'] text-[10px] uppercase tracking-wide border border-[#2A241C] px-2 py-1 text-[#55493A]"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="font-['Special_Elite'] text-[12px] uppercase tracking-wide text-[#2C5A78] hover:text-[#BD3B23] flex items-center gap-1 w-fit"
            >
              Read the story <ArrowUpRight size={14} />
            </a>
          </div>
        ))}
      </div>

      {/* sticky note saying more is coming */}
      <div className="hidden lg:block absolute bottom-10 right-10 bg-[#FFE58A] shadow-md px-4 py-3 rotate-[4deg] text-left text-[11px] font-['Special_Elite'] text-[#2A241C] w-40">
        More stories coming to press soon!
      </div>
    </section>
  );
}