import Skills from "../constants/Skills.jsx";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { bottomToTop } from "../Animations/bottomToTop.js";

const skillGroups = [
  { category: "Frameworks & Libraries", skills: Skills.frameworks },
  { category: "Languages", skills: Skills.languages },
  { category: "Databases", skills: Skills.databases },
  { category: "Tools", skills: Skills.tools },
  { category: "APIs", skills: Skills.api },
];

export default function SkillsSection() {
  const cardsRef = useRef(null);

  useGSAP(() => {
    if (!cardsRef.current) return;

    bottomToTop({ targets: cardsRef.current.children });
  }, { scope: cardsRef });

  return (
    <div
      id="id-skills-section-wrapper"
      ref={cardsRef}
      className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {skillGroups.map(({ category, skills }) => (
        <SkillCard key={category} category={category} skills={skills} />
      ))}
    </div>
  );
}

function SkillCard({ category, skills }) {
  return (
    <section className="flex min-h-[12rem] flex-col gap-4 rounded-xl border border-white/15 bg-[#170904]/75 p-4 text-[#f4eee9] shadow-[0_12px_36px_rgba(0,0,0,0.14)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 hover:bg-[#170904]/85 sm:p-5">
      <h2 className="border-b border-white/10 pb-3 text-base font-semibold tracking-wide text-[#f1a777] sm:text-lg">
        {category}
      </h2>

      <ul className="flex flex-wrap content-start gap-2">
        {Object.values(skills).map((skill) => (
          <li key={skill.name}>
            <a
              href={skill.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-3 py-2 text-sm leading-none text-[#f4eee9]/80 backdrop-blur-md transition duration-200 hover:border-white/35 hover:bg-white/[0.09] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99a66]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center text-base text-[#f1a777]">
                {skill.icon}
              </span>
              <span>{skill.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
