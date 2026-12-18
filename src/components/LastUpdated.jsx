import { useRef } from "react";
import { useGithubLastCommit } from "../hooks/useGithubLastCommit";
import { useEffect } from "react";
import { BsGithub } from "react-icons/bs";

function LastUpdated({ repoUrl }) {
  const { commit, loading } = useGithubLastCommit(repoUrl);

  const scopeRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    if (!scopeRef.current) return;

    const ctx = gsap.context(() => {
      bottomToTop({
        targets: scopeRef.current.children,
        y: 300,
        duration: 0.8,
      });
    }, scopeRef);

    hasAnimated.current = true;

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="profile-last-update-indicator"
    >
      {!loading && commit && (
        <a
          href={commit.url}
          target="_blank"
          rel="noopener noreferrer"
          className="profile-last-update-link flex items-center gap-2 hoverStyle text-primary-dark"
          title={`${commit.message} (${commit.sha})`}
        >
          <BsGithub />
          <span>
            Updated <Time time={commit.date} />
          </span>
        </a>
      )}
    </div>
  );
}

export default LastUpdated;