export default function ProjectCard({ project, isSelected, onSelect }) {
  const isOngoing = /now|progress|ongoing/i.test(project.timeline ?? "");

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={`group grid h-56 min-w-0 shrink-0 grid-cols-1 grid-rows-[5.5rem_minmax(0,1fr)] overflow-hidden rounded-xl border text-left shadow-[0_12px_36px_rgba(0,0,0,0.16)] backdrop-blur-md transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99a66] md:h-36 md:grid-cols-[6rem_minmax(0,1fr)] md:grid-rows-1 xl:h-36 ${
        isSelected
          ? "border-[#e99a66]/60 bg-[#170904]/90"
          : "border-white/15 bg-white/[0.035] hover:border-white/30 hover:bg-white/[0.07]"
      }`}
    >
      <span className="flex h-full w-full items-center justify-center overflow-hidden bg-white/5 md:h-24 md:w-24 mt-5">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#56392a] to-[#21130e] font-serif text-2xl tracking-[0.16em] text-white/80">
            TWL
          </span>
        )}
      </span>

      <span className="flex min-h-0 min-w-0 flex-col gap-2 overflow-hidden p-3">
        <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.13em] text-[#f4eee9]/55">
          {project.timeline}
          {isOngoing && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.12)]" />}
        </span>
        <span className="line-clamp-2 text-sm font-semibold leading-snug text-white transition-colors group-hover:text-[#e99a66] sm:text-base">
          {project.title}
        </span>
        <span className="mt-auto flex flex-wrap gap-1.5">
          {(project.tags ?? []).slice(0, 3).map((tag) => (
            <span
              key={tag.name}
              className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-[0.58rem] leading-tight text-[#f4eee9]/65"
            >
              {tag.name}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
