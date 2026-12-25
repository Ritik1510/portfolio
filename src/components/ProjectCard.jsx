export default function ProjectCard({ project, onSelect, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onSelect}
      aria-label={"Open " + project.title}
      data-animate
      className="group flex min-w-0 flex-col items-center gap-2 rounded-xl p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99a66]"
    >
      <span className="flex aspect-square w-20 items-center justify-center overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#24130e]/85 p-2 shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition-colors duration-200 group-hover:border-[#e99a66]/60 group-hover:bg-[#382016]/90 sm:w-24">
        {project.icon ? (
          <img src={project.icon} alt="" className="h-full w-full object-contain object-center" />
        ) : (
          <span className="text-lg font-semibold text-[#f1a777]">{project.shortName}</span>
        )}
      </span>
      <span className="max-w-full text-sm font-medium text-[#f4eee9] transition-colors group-hover:text-[#e99a66]">
        {project.shortName}
      </span>
    </button>
  );
}
