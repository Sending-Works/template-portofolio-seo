import Link from "next/link";
import ClientIcon from "@/components/shared/ClientIcon";

const Footer = () => {
  const year = new Date().getFullYear();

  const nav = [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com/your-username", icon: "lucide:github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username", icon: "lucide:linkedin" },
    { label: "Email", href: "mailto:you@example.com", icon: "lucide:mail" },
  ];

  return (
    <footer
      className={[
        "border-t border-black/5 dark:border-white/10",
        "bg-white/70 dark:bg-zinc-900/60 backdrop-blur-md",
        // Pastikan tidak ketutup BottomControls
        "pt-8 pb-10",
      ].join(" ")}
      // Tambahkan ruang ekstra agar aman dengan BottomControls
      style={{ paddingBottom: "calc(1.5rem + var(--bottom-nav-size, 44px))" }}
    >
      <div className="mx-auto w-full max-w-5xl px-4">
        {/* Top row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          {/* Brand/intro singkat */}
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-accent bg-accent-soft text-zinc-900 dark:text-white text-sm font-semibold">
                Y
              </span>
              <span className="text-lg font-semibold text-zinc-900 dark:text-white">Your Name</span>
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Frontend Developer — Next.js & Tailwind CSS.
            </p>

            {/* Credit brand accent */}
            <p className="mt-3 text-sm font-medium">
              <span className="text-accent">Designed by Sending Development</span>
            </p>
          </div>

          {/* Navigation + Socials */}
          <div className="flex flex-col gap-6 md:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  aria-label={s.label}
                  className={[
                    "inline-flex h-9 w-9 items-center justify-center rounded-md",
                    "border border-black/5 dark:border-white/10 ring-1 ring-accent",
                    "bg-accent-soft text-zinc-900 dark:text-white",
                    "hover:opacity-90 transition-opacity",
                  ].join(" ")}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <ClientIcon icon={s.icon} className="text-[18px]" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-black/5 dark:border-white/10 pt-4 text-xs text-zinc-600 dark:text-zinc-400 md:flex-row">
          <p>© {year} Your Name. All rights reserved.</p>
          <p>
            Built with <span className="text-accent">Next.js</span> + <span className="text-accent">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;