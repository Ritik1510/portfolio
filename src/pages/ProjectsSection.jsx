import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { IoEarthOutline } from "react-icons/io5";
import ProjectCard from "../components/ProjectCard.jsx";
import Projects from "../constants/Projects";
import { bottomToTop } from "../Animations/bottomToTop.js";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const mobilePreviewRef = useRef(null);
  const projectListRef = useRef(null);

  useGSAP(() => {
    bottomToTop({ targets: "#id-tab-tracker-heading" });
  }, []);

  useGSAP(() => {
    if (!projectListRef.current) return;

    bottomToTop({ targets: projectListRef.current.children });
  }, { scope: projectListRef });

  useEffect(() => {
    if (!selectedProject || window.matchMedia("(min-width: 1280px)").matches) return;
    mobilePreviewRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedProject]);

  const featuredProject = selectedProject ?? Projects[0];

  return (
    <section
      aria-label="Selected projects"
      className="mx-auto flex w-full flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#24130e]/80 via-[#170904]/75 to-[#120703]/80 p-4 text-[#f4eee9] shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:gap-8 sm:p-6 xl:h-[calc(100svh-5.5rem)] xl:max-h-[820px] xl:min-h-[600px] xl:grid xl:grid-rows-[auto_minmax(0,1fr)_auto] xl:gap-8 xl:p-[clamp(1.5rem,3.2vw,3.5rem)]"
    >
      <header className="flex items-center justify-between gap-4 text-[0.62rem] uppercase tracking-[0.12em] text-[#f4eee9]/60 sm:text-[0.68rem]">
        <span className="font-bold text-white">RITIK <span className="font-normal text-[#f4eee9]/55">— PORTFOLIO</span></span>
        <span>Selected work / {String(Projects.length).padStart(2, "0")}</span>
      </header>

      <div className="flex flex-col gap-6 xl:min-h-0 xl:grid xl:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] xl:items-center xl:gap-8">
        <div className="hidden min-h-0 xl:block">
          <ProjectPreview project={featuredProject} />
        </div>

        <div
          role="region"
          aria-label="Choose a project to preview"
          tabIndex={0}
          ref={projectListRef}
          className="grid h-[calc(2*14rem+1rem)] min-w-0 shrink-0 grid-cols-1 gap-4 overflow-y-auto overscroll-contain pr-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99a66] md:h-[calc(2*9rem+1.25rem)] xl:flex xl:flex-col xl:justify-start xl:gap-5"
        >
          {Projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              isSelected={featuredProject.title === project.title}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {selectedProject && (
          <div ref={mobilePreviewRef} className="scroll-mt-4 xl:hidden">
            <ProjectPreview project={selectedProject} />
          </div>
        )}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[0.6rem] uppercase tracking-[0.1em] text-[#f4eee9]/60 sm:text-[0.68rem]">
        <span>Independent work <span aria-hidden="true">·</span> Built with curiosity</span>
        <a className="shrink-0 text-[#f4eee9] transition-colors hover:text-[#e99a66]" href="/contact">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </section>
  );
}

function ProjectPreview({ project }) {
  const primaryUrl = project.link && project.link !== "#"
    ? project.link
    : project.repository;
  const secondaryUrl = project.repository && project.repository !== primaryUrl
    ? project.repository
    : null;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#170904]/65 shadow-[0_16px_48px_rgba(0,0,0,0.2)] backdrop-blur-xl">
      <div className="flex h-48 w-full items-center justify-center overflow-hidden bg-black/20 sm:h-60 xl:h-[clamp(12rem,28vh,20rem)]">
        {project.image ? (
          <img src={project.image} alt={project.title} className="h-full w-full object-contain object-center" />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#56392a] to-[#21130e] font-serif text-5xl tracking-[0.16em] text-white/80">
            TWL
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-[0.65rem] uppercase tracking-[0.14em] text-[#f4eee9]/55">
          <span>{project.timeline}</span>
          {/(now|progress|ongoing)/i.test(project.timeline ?? "") && (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          )}
        </div>
        <h2 className="font-serif text-2xl leading-tight text-white sm:text-3xl">{project.title}</h2>
        <p className="max-w-prose text-sm leading-relaxed text-[#f4eee9]/75">{project.Description}</p>

        <div className="flex flex-wrap gap-2">
          {(project.tags ?? []).map((tag) => (
            <span key={tag.name} className="rounded-full border border-white/15 bg-white/[0.035] px-2.5 py-1 text-xs text-[#f4eee9]/75">
              {tag.name}
            </span>
          ))}
        </div>

        <div className="mt-1 flex flex-wrap gap-2">
          {primaryUrl && (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4eee9] px-4 py-2 text-xs font-medium text-[#21120d] transition hover:bg-white"
            >
              <IoEarthOutline /> Open project <span aria-hidden="true">↗</span>
            </a>
          )}
          {secondaryUrl && (
            <a
              href={secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#f4eee9]/80 transition hover:border-white/40 hover:text-white"
            >
              <IoEarthOutline /> App preview <span aria-hidden="true">↗</span>
            </a>
          )}
          {(project.otherLinks ?? []).map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#f4eee9]/80 transition hover:border-white/40 hover:text-white"
            >
              {link.icon} {link.label || "More details"} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
