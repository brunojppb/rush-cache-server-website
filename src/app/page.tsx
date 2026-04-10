export default function Page() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background pattern */}
      <div className="bg-dot-pattern absolute inset-0 opacity-[0.4] dark:opacity-[0.5]" />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 via-transparent to-cyan-50/60 dark:from-emerald-950/20 dark:via-transparent dark:to-cyan-950/20" />

      <main className="relative">
        {/* ── Hero ── */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="pt-20 pb-16 text-center lg:pt-32">
            <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl dark:text-white">
              Rush build cache server,{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-300">
                built for speed
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              A high-performance HTTP caching server written in{" "}
              <a
                href="https://www.rust-lang.org/"
                className="font-medium text-orange-500 hover:underline"
              >
                Rust
              </a>{" "}
              for{" "}
              <a
                href="https://rushjs.io/"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Rush
              </a>{" "}
              monorepos. Streams artifacts directly to S3-compatible storage
              with dual-tier authentication and zero memory overhead.
            </p>

            {/* Storage providers */}
            <div className="mt-10 flex justify-center">
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Works with popular S3-compatible providers:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <span>Amazon S3</span>
                  <span className="hidden sm:inline text-slate-300 dark:text-slate-600">
                    /
                  </span>
                  <span>Cloudflare R2</span>
                  <span className="hidden sm:inline text-slate-300 dark:text-slate-600">
                    /
                  </span>
                  <span>MinIO</span>
                  <span className="hidden sm:inline text-slate-300 dark:text-slate-600">
                    /
                  </span>
                  <span>RustFS</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 flex justify-center">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-500 hover:shadow-emerald-500/40 active:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:active:bg-emerald-600"
                href="https://github.com/brunojppb/rush-cache-server"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                    clipRule="evenodd"
                  />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Why Rush Cache Server?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Purpose-built for Rush monorepos. Never rebuild the same
              artifacts twice.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 dark:bg-orange-500/20">
                <svg className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Built with Rust
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Single binary, no runtime dependencies. Built on Actix-web
                and Tokio for maximum throughput. Starts in under a second.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 dark:bg-blue-500/20">
                <svg className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                S3-Compatible Storage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Works with Amazon S3, Cloudflare R2, MinIO, RustFS, and any
                S3-compatible object store out of the box.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20">
                <svg className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Dual-Tier Authentication
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Separate read-only tokens for developers and read-write
                tokens for CI. No publicly accessible S3 buckets needed.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 dark:bg-purple-500/20">
                <svg className="h-5 w-5 text-purple-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Streaming Architecture
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Artifacts stream directly between clients and S3 without
                buffering in memory. Constant memory usage regardless of
                artifact size.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 dark:bg-cyan-500/20">
                <svg className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                OpenTelemetry Built-in
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Native OTLP/gRPC distributed tracing and metrics. Works
                with Datadog, Honeycomb, Jaeger, and Prometheus.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10 dark:bg-rose-500/20">
                <svg className="h-5 w-5 text-rose-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Minimal Footprint
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Scratch-based Docker image at just a few megabytes. ~50 MB
                baseline memory. Deploy on the smallest instances.
              </p>
            </div>
          </div>
        </section>

        {/* ── Deployment Options ── */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Deploy your way
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Three deployment options to match your infrastructure. Same
              performance everywhere.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-3">
            {/* GitHub Action */}
            <div className="relative overflow-hidden rounded-xl border border-slate-200 p-6 dark:border-slate-700/60">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-emerald-500 to-emerald-400" />
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                GitHub Action
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Drop-in action for GitHub workflows. Starts as a background
                service with automatic health checking.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Zero configuration
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Automatic startup and shutdown
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Built-in health checks
                </li>
              </ul>
            </div>

            {/* Docker */}
            <div className="relative overflow-hidden rounded-xl border border-slate-200 p-6 dark:border-slate-700/60">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-cyan-500 to-cyan-400" />
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                Docker Container
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Universal deployment with the official GHCR image. Works
                with GitLab CI, Jenkins, or any system that runs containers.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Any CI provider
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Self-hosted or cloud
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Linux AMD64 and ARM64
                </li>
              </ul>
            </div>

            {/* Kubernetes */}
            <div className="relative overflow-hidden rounded-xl border border-slate-200 p-6 dark:border-slate-700/60">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-purple-500 to-purple-400" />
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                Kubernetes
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Production-grade deployment with sample manifests. Graceful
                shutdown via SIGTERM, minimal resource requirements.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Liveness and readiness probes
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Multi-replica support
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  100m CPU / 64Mi memory
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── Code Examples ── */}
        <section className="bg-slate-50 dark:bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Get started in minutes
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                Copy-paste examples for your preferred deployment method.
              </p>
            </div>

            {/* GitHub Action example */}
            <div className="mt-16 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
                <h3 className="font-medium text-slate-900 dark:text-white">
                  GitHub Action
                </h3>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  Recommended
                </span>
              </div>
              <div className="p-6">
                <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm leading-relaxed text-slate-100 dark:bg-slate-950">
                  <code>{`jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Rush Cache Server
        uses: brunojppb/rush-cache-server@v1
        env:
          S3_BUCKET: my-rush-cache
          S3_REGION: us-east-1
          S3_ACCESS_KEY: \${{ secrets.S3_ACCESS_KEY }}
          S3_SECRET_KEY: \${{ secrets.S3_SECRET_KEY }}
          CACHE_TOKENS_READ_ONLY: \${{ secrets.CACHE_TOKEN_RO }}
          CACHE_TOKENS_READ_WRITE: \${{ secrets.CACHE_TOKEN_RW }}

      - name: Build
        run: rush build`}</code>
                </pre>
              </div>
            </div>

            {/* Docker example */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
                <h3 className="font-medium text-slate-900 dark:text-white">
                  Docker
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  GitLab CI, Jenkins, etc.
                </span>
              </div>
              <div className="p-6">
                <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm leading-relaxed text-slate-100 dark:bg-slate-950">
                  <code>{`docker run -p 8080:8080 \\
  -e S3_BUCKET=my-rush-cache \\
  -e S3_REGION=us-east-1 \\
  -e S3_ACCESS_KEY=your-access-key \\
  -e S3_SECRET_KEY=your-secret-key \\
  -e CACHE_TOKENS_READ_ONLY=tok_ro_dev1 \\
  -e CACHE_TOKENS_READ_WRITE=tok_rw_ci \\
  ghcr.io/brunojppb/rush-cache-server:latest`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              MIT License. Built with{" "}
              <a
                href="https://www.rust-lang.org/"
                className="font-medium text-orange-500 hover:underline"
              >
                Rust
              </a>
              .
            </p>
            <a
              href="https://github.com/brunojppb/rush-cache-server"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              GitHub &rarr;
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
