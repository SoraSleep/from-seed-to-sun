import { createFileRoute } from "@tanstack/react-router";
import { SoraExperience } from "@/experience/SoraExperience";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <SoraExperience />;
}
