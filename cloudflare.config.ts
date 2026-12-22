import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "winter-wonder",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-22",
    workersDev: true,
    domains: ["winterwonder.com", "www.winterwonder.com"],
    observability: {
      enabled: true,
      headSamplingRate: 1,
      traces: {
        enabled: true,
        headSamplingRate: 0.25,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/assets/*",
        "!/audio/*",
        "!/video/*",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
    },
  }),
});
