import React from "react";
// import { Mail} from "lucide-react";

// props coming from the parent:
// email -> contact email address to show
// github -> full github profile url
// linkedin -> full linkedin profile url
// sectionRef -> ref callback so the parent can track when this section is visible
export default function Contact({
  email,
  github = "https://github.com/",
  linkedin = "https://linkedin.com/",
  sectionRef,
}) {
  const contactMethods = [
    {
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      rotate: "-rotate-2",
    },
    {
      label: "GitHub",
      value: "See the code",
      href: github,
      rotate: "rotate-1",
    },
    {
      label: "LinkedIn",
      value: "Let's connect",
      href: linkedin,
      rotate: "-rotate-1",
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen snap-start flex flex-col justify-center items-center px-6 py-24 relative"
    >
      <div className="max-w-2xl w-full text-center">
        <div className="flex items-center justify-center gap-3 text-[#BD3B23] font-['Bevan'] text-[13px] tracking-[3px] uppercase mb-2">
          <span className="w-8 h-[2px] bg-[#BD3B23]" />
          Section D — Want Ads
          <span className="w-8 h-[2px] bg-[#BD3B23]" />
        </div>
        <h2 className="font-['Bevan'] text-[32px] md:text-[52px] mb-8">
          Got a Story Worth Telling?
        </h2>

        {/* classifieds box */}
        <div className="border-2 border-[#2A241C] bg-[#FBF5E6] px-8 py-10 relative">
          <p className="text-[#D89B2A] text-xs tracking-[8px] mb-6">
            ★ ★ ★
          </p>

          <p className="text-[#55493A] text-[15px] mb-8">
            WANTED: a business ready to launch, rebuild, or finally fix that
            website. Inquire within, three ways to reach the newsroom below.
          </p>

          {/* three contact tickets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {contactMethods.map(({ label, value, href, rotate }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
                className={`bg-[#F2E8D3] border-2 border-dashed border-[#2A241C] px-4 py-5 flex flex-col items-center gap-2 ${rotate} hover:rotate-0 hover:-translate-y-1 hover:border-[#BD3B23] hover:text-[#BD3B23] transition-all duration-300`}
              >
                <p className="font-['Bevan'] text-sm uppercase tracking-wide">
                  {label}
                </p>
                <p className="font-['Special_Elite'] text-[11px] text-[#55493A] break-all">
                  {value}
                </p>
              </a>
            ))}
          </div>

          <p className="text-[#D89B2A] text-xs tracking-[8px] mt-8">
            ★ ★ ★
          </p>
        </div>

        <div className="mt-10 font-['Special_Elite'] text-[11px] tracking-wide text-[#55493A]">
          © {new Date().getFullYear()} The Likhitha Times — Printed
          Digitally, Delivered Daily.
        </div>
      </div>

      {/* classified-style sticky notes */}
      <div className="hidden md:block absolute bottom-16 left-10 bg-[#FFE58A] shadow-md px-4 py-3 rotate-[-5deg] text-left text-[11px] font-['Special_Elite'] text-[#2A241C] w-44">
        Open for freelance gigs — send your brief!
      </div>
      {/* <div className="hidden md:block absolute top-32 right-10 bg-[#FFE58A] shadow-md px-4 py-3 rotate-[6deg] text-left text-[11px] font-['Special_Elite'] text-[#2A241C] w-40">
        Replies printed within 24 hours ⏱
      </div> */}

      {/* torn notebook-paper sticky note, taped at the top, sits in the empty space to the right */}
      <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-8 xl:right-20 w-48 rotate-[4deg]">
        {/* tape strip, jagged on both long edges */}
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#7C93A3]/70 -rotate-3 z-20"
          style={{
            clipPath:
              "polygon(0% 25%,10% 0%,20% 30%,30% 0%,40% 25%,50% 0%,60% 30%,70% 0%,80% 25%,90% 0%,100% 30%,100% 75%,90% 100%,80% 70%,70% 100%,60% 75%,50% 100%,40% 70%,30% 100%,20% 75%,10% 100%,0% 70%)",
          }}
        />

        {/* the note itself: torn ragged edge on the bottom, holes down the left side */}
        <div
          className="relative bg-[#EDE2CB] shadow-lg pl-9 pr-5 pt-8 pb-10"
          style={{
            clipPath:
              "polygon(0% 0%,100% 0%,100% 92%,94% 97%,88% 90%,82% 98%,76% 91%,70% 97%,64% 90%,58% 98%,52% 91%,46% 97%,40% 90%,34% 98%,28% 91%,22% 97%,16% 90%,10% 98%,4% 91%,0% 95%)",
          }}
        >
          <div className="absolute left-2 top-4 bottom-10 flex flex-col justify-between">
            {Array.from({ length: 7 }).map((_, i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full bg-[#F2E8D3] shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]"
              />
            ))}
          </div>

          <p className="font-['Special_Elite'] text-[12px] text-[#2A241C] leading-relaxed">
            P.S. — I reply to emails faster than I reply to texts 📬
          </p>
        </div>
      </div>
    </section>
  );
}