import Image from "next/image";

const EMAIL = "fortuneokwu@gmail.com";
const YEAR = new Date().getFullYear();

export default function Home() {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-6 py-20">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
          }}
        />
        <div className="animate-drift absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[110px]" />
        <div
          className="animate-drift absolute left-1/3 top-2/3 h-[24rem] w-[24rem] rounded-full bg-white/[0.03] blur-[100px]"
          style={{ animationDelay: "-8s" }}
        />
      </div>

      {/* content */}
      <main className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <Image
          src="/favicon.png"
          alt="Fortune Okwu logo"
          width={44}
          height={44}
          className="animate-fade-up mb-6 rounded-lg"
          priority
        />

        <div
          className="animate-fade-up mb-8 flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs tracking-wider text-muted"
          style={{ animationDelay: "0.05s" }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          FORTUNE&nbsp;OKWU
        </div>

        <h1
          className="animate-fade-up text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="text-muted">// </span>
          under_construction
        </h1>

        <p
          className="animate-fade-up mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base"
          style={{ animationDelay: "0.25s" }}
        >
          This portfolio is being rebuilt. Check back shortly.
        </p>

        <div
          className="animate-fade-up mt-10 w-full max-w-sm rounded-lg border border-border bg-surface p-4 text-left"
          style={{ animationDelay: "0.35s" }}
        >
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-[11px] text-muted">status.log</span>
          </div>
          <p className="text-xs leading-relaxed text-accent sm:text-sm">
            <span className="text-muted">$</span> deploying new build
            <span className="animate-blink">_</span>
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-accent/70" />
          </div>
        </div>

        <a
          href={`mailto:${EMAIL}`}
          className="animate-fade-up group mt-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          style={{ animationDelay: "0.45s" }}
        >
          <span className="border-b border-transparent group-hover:border-foreground">
            {EMAIL}
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </main>

      <footer
        className="animate-fade-up absolute bottom-6 left-0 right-0 z-10 text-center text-[11px] text-muted/70"
        style={{ animationDelay: "0.55s" }}
      >
        © {YEAR} Fortune Okwu — all rights reserved
      </footer>
    </div>
  );
}
