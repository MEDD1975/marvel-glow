import { createFileRoute } from "@tanstack/react-router";
import { QrCode } from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kivoir — Espace patient privé" },
      {
        name: "description",
        content:
          "Accédez aux informations et ressources transmises par votre professionnel de santé en scannant le QR code qu’il vous a remis.",
      },
    ],
  }),
  component: PatientAccessPage,
});

function PatientAccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 sm:py-12">
      <section
        aria-labelledby="patient-access-title"
        className="flex min-h-[min(820px,calc(100vh-4rem))] w-full max-w-5xl flex-col items-center justify-center rounded-[2rem] border-2 border-[#dbe5f2] bg-white px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16 lg:px-24"
      >
        <Logo
          size="lg"
          className="text-[#47847e] [&_span]:text-slate-900"
        />

        <p className="mt-16 text-sm font-bold uppercase tracking-[0.18em] text-[#416ac4] sm:mt-20 sm:text-lg">
          Espace patient privé
        </p>
        <h1
          id="patient-access-title"
          className="mt-8 max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:mt-12 sm:text-6xl lg:text-7xl"
        >
          Accédez à votre parcours via le QR code
        </h1>
        <p className="mt-10 max-w-3xl text-pretty text-lg leading-relaxed text-slate-600 sm:mt-16 sm:text-2xl sm:leading-[1.8]">
          Cet espace contient des informations transmises par votre professionnel
          de santé. Scannez le QR code remis par votre médecin ou votre
          kinésithérapeute pour y accéder.
        </p>
        <div className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#f0f4fc] px-6 py-4 text-base font-semibold text-[#416ac4] sm:mt-16 sm:px-8 sm:text-xl">
          <QrCode className="size-6 shrink-0" aria-hidden="true" />
          <span>Accès sécurisé par QR code</span>
        </div>
      </section>
    </main>
  );
}
