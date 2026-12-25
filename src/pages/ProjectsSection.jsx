import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useLocation, useSearch } from "wouter";
import { IoArrowBackOutline, IoEarthOutline } from "react-icons/io5";
import ProjectCard from "../components/ProjectCard.jsx";
import Projects from "../constants/Projects.js";
import { bottomToTop } from "../Animations/bottomToTop.js";

export default function ProjectsSection() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const selectedId = new URLSearchParams(search).get("project");
  const selectedProject = Projects.find((project) => project.id === selectedId);
  const viewRef = useRef(null);
  const headingRef = useRef(null);
  const buttonsRef = useRef(new Map());
  const previousIdRef = useRef(null);
  const openedFromListRef = useRef(false);

  useGSAP(() => {
    if (!viewRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    bottomToTop({
      targets: viewRef.current.querySelectorAll("[data-animate]"),
      y: 24,
      duration: 0.45,
      stagger: 0.06,
    });
  }, { scope: viewRef, dependencies: [selectedProject?.id], revertOnUpdate: true });

  useEffect(() => {
    if (selectedProject) {
      headingRef.current?.focus({ preventScroll: true });
      previousIdRef.current = selectedProject.id;
    } else {
      if (previousIdRef.current) {
        buttonsRef.current.get(previousIdRef.current)?.focus({ preventScroll: true });
      }
      previousIdRef.current = null;
      openedFromListRef.current = false;
    }
  }, [selectedProject]);

  function openProject(project) {
    openedFromListRef.current = true;
    navigate("/projects?project=" + encodeURIComponent(project.id));
  }

  function backToProjects() {
    if (openedFromListRef.current) {
      window.history.back();
    } else {
      navigate("/projects", { replace: true });
    }
  }

  return (
    <section
      aria-label="Projects"
      className="mx-auto w-full max-w-6xl rounded-2xl border border-white/10 bg-gradient-to-br from-[#24130e]/80 via-[#170904]/75 to-[#120703]/80 p-4 text-[#f4eee9] shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:p-6 lg:p-8"
    >
      <div ref={viewRef} key={selectedProject?.id ?? "list"}>
        {selectedProject ? (
          <ProjectDetails project={selectedProject} onBack={backToProjects} headingRef={headingRef} />
        ) : (
          <>
            <header data-animate className="mb-6 sm:mb-8">
              <h2 className="font-serif text-2xl text-white sm:text-3xl">Project apps</h2>
              <p className="mt-1 text-sm text-[#f4eee9]/65">Select a project to explore it.</p>
            </header>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(6.5rem,100%),1fr))] justify-items-center gap-x-2 gap-y-5 sm:gap-5">
              {Projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={() => openProject(project)}
                  buttonRef={(element) => {
                    if (element) buttonsRef.current.set(project.id, element);
                    else buttonsRef.current.delete(project.id);
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function ProjectDetails({ project, onBack, headingRef }) {
  const primaryUrl = project.link && project.link !== "#" ? project.link : project.repository;
  const secondaryUrl = project.repository && project.repository !== primaryUrl ? project.repository : null;

  return (
    <article className="flex flex-col gap-5 sm:gap-7">
      <div data-animate>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-[#f4eee9] transition-colors hover:border-[#e99a66]/60 hover:text-[#e99a66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99a66]"
        >
          <IoArrowBackOutline aria-hidden="true" /> Back to projects
        </button>
      </div>

      <div data-animate className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-8">
        <div className="flex min-h-48 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/20 p-3 sm:min-h-64">
          {project.image ? (
            <img src={project.image} alt={project.title} className="max-h-72 w-full object-contain object-center" />
          ) : (
            <span className="font-serif text-4xl text-[#f1a777]">{project.shortName}</span>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#f4eee9]/60">
            {project.timeline}
            {/now|progress|ongoing/i.test(project.timeline ?? "") && (
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-label="Ongoing" />
            )}
          </div>
          <h2 ref={headingRef} tabIndex={-1} className="font-serif text-3xl leading-tight text-white outline-none sm:text-4xl">
            {project.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#f4eee9]/80 sm:text-base">{project.Description}</p>
          <div className="flex flex-wrap gap-2">
            {(project.tags ?? []).map((tag) => (
              <span key={tag.name} className="rounded-full border border-white/15 bg-white/[0.035] px-3 py-1 text-xs text-[#f4eee9]/75">
                {tag.name}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {primaryUrl && (
              <a href={primaryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#f4eee9] px-4 py-2 text-sm font-medium text-[#21120d] transition-colors hover:bg-white">
                <IoEarthOutline aria-hidden="true" /> Open project <span aria-hidden="true">↗</span>
              </a>
            )}
            {secondaryUrl && (
              <a href={secondaryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:border-white/40">
                App preview <span aria-hidden="true">↗</span>
              </a>
            )}
            {(project.otherLinks ?? []).map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:border-white/40">
                {link.label || "More details"} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
