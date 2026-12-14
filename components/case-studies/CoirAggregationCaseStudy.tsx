import type { ProjectItem } from "@/data/projects";

export default function CoirAggregationCaseStudy({
  project,
}: {
  project: ProjectItem;
}) {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FF5A1F]">
        {project.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600">
        {project.intro}
      </p>
      <div className="mt-8 border border-[#0A0A0A] p-5">
        <p className="font-mono text-xs uppercase tracking-wide">{project.metricBanner}</p>
      </div>
      <ul className="mt-8 space-y-3">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="border-l-2 border-[#FF5A1F] pl-4 text-neutral-700">
            {highlight}
          </li>
        ))}
      </ul>
    </article>
  );
}
