import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { PROJECTS_DATA } from "@/data/projects";
import PaymentGatewayCaseStudy from "@/components/case-studies/PaymentGatewayCaseStudy";
import CoirAggregationCaseStudy from "@/components/case-studies/CoirAggregationCaseStudy";
import ChatAssistantCaseStudy from "@/components/case-studies/ChatAssistantCaseStudy";
export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
              Loading case study...
            </div>
          }
        >
          <ProjectCaseStudyContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {slug === "payment-gateway" && (
        <PaymentGatewayCaseStudy project={project} />
      )}
      {slug === "coir-aggregation-platform" && (
        <CoirAggregationCaseStudy project={project} />
      )}
      {slug === "chat-assistant" && (
        <ChatAssistantCaseStudy project={project} />
      )}
    </>
  );
}