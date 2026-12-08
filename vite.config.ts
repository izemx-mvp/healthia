// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

import { writeImageManifest } from "./scripts/image-manifest.mjs";

/**
 * Keeps src/generated/image-manifest.ts in sync with public/images: written on dev start and
 * build start, rewritten when an image is added or removed while the dev server runs.
 */
function imageManifest(): Plugin {
  const isImage = (file: string) => file.replaceAll("\\", "/").includes("/public/images/");
  return {
    name: "healthia:image-manifest",
    buildStart() {
      writeImageManifest();
    },
    configureServer(server) {
      writeImageManifest();
      const sync = (file: string) => {
        if (isImage(file)) writeImageManifest();
      };
      server.watcher.on("add", sync);
      server.watcher.on("unlink", sync);
    },
  };
}

export default defineConfig({
  plugins: [imageManifest()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
