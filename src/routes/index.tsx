import { createFileRoute, redirect } from "@tanstack/react-router";

import { defaultBrandId } from "@/config/brands";

// "/" sends visitors to the default country site. Country detection can replace this later.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/$country", params: { country: defaultBrandId } });
  },
  head: () => ({ meta: [{ title: "Healthia" }] }),
});
