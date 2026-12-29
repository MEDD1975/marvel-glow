import { createFileRoute } from "@tanstack/react-router";
import { PatientLanding } from "@/components/PatientLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kivoir — Qui voir, quand ? Conseils et parcours de soins" },
      { name: "description", content: "Kivoir vous aide à retrouver les ressources et les conseils transmis par votre professionnel de santé." },
      { property: "og:title", content: "Kivoir — Qui voir, quand ?" },
      { property: "og:description", content: "Retrouvez les conseils et le parcours transmis par votre professionnel de santé." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { started: boolean; pathway?: string | undefined; doctorName?: string | undefined } => ({
    started: search["started"] === true || search["started"] === "1",
    pathway: typeof search["pathway"] === "string" ? search["pathway"] : undefined,
    doctorName: typeof search["doctorName"] === "string" ? search["doctorName"] : undefined,
  }),
  component: HomePage,
});

function HomePage() {
  const search = Route.useSearch();

  return <PatientLanding search={search} />;
}
