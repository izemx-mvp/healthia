import { createFileRoute } from "@tanstack/react-router";

import { JournalIndex } from "@/sites/sinnova/components/journal/JournalIndex";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/journal/")({
  head: () =>
    snHead({
      title: "Le Journal — guides cliniques et conseils",
      description:
        "Adhésion, facettes, zircone, protection pulpaire, fraises : des guides cliniques courts et concrets par l'équipe technique Sinnova.",
      path: "/journal",
    }),
  component: JournalIndex,
});
