import Section from "@/components/shared/Section";
import ClientIcon from "@/components/shared/ClientIcon";
import Image from "next/image";
import TypingText from "@/components/shared/TypingText";

const HomeSection = () => {
  return (
    <Section id="home">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
        {/* Avatar kecil berbentuk lingkaran */}
        <div className="order-first md:order-none flex md:block justify-center">
          <div
            className={[
              "relative rounded-full overflow-hidden",
              // Ukuran avatar (kecil)
              "w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64",
              // Style kartu halus + ring accent (warna third)
              "border border-black/5 dark:border-white/10",
              "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-2 ring-accent shadow-sm",
            ].join(" ")}
          >
            <Image
              src="/profile.jpg"
              alt="Profile photo"
              fill
              sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, 256px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="order-last">
          {/* Label availability — lebih besar + titik di kiri */}
          <div className="mb-2">
            <span
              className={[
                "inline-flex items-center gap-2 rounded-full",
                "px-3.5 py-1.5 text-[12px] sm:text-sm font-semibold",
                "border border-black/5 dark:border-white/10 ring-1 ring-accent",
                "bg-accent-soft text-zinc-900 dark:text-white",
              ].join(" ")}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-accent"
                style={{ boxShadow: "0 0 0 3px var(--color-third-soft)" }}
              />
              Available for Work
            </span>
          </div>

          {/* Sapaan + Nama: ukuran sama, beda weight */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl tracking-tight text-zinc-900 dark:text-white">
            <span className="font-medium">Hello, I’m</span>{" "}
            <span className="font-bold">Your Name</span>
          </h1>

          {/* Typing animation tepat di bawah nama */}
          <TypingText
            words={["Golang Developer", "Mobile Developer", "FullStack Developer", "TypeScript Developer"]}
            className="mt-2 block text-xl sm:text-2xl font-medium text-zinc-800 dark:text-zinc-100"
          />

          <p className="mt-4 text-zinc-700 dark:text-zinc-200 leading-relaxed">
            I build modern web apps with Next.js and Tailwind CSS. Some projects include dashboards, landing pages,
            and component libraries with high performance and accessibility in mind.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href="#projects"
              className="btn-accent"
            >
              <ClientIcon icon="lucide:folder" className="text-[18px]" />
              View Projects
            </a>
            <a
              href="#contact"
              className={[
                "inline-flex items-center gap-2 rounded-full",
                "border border-black/5 dark:border-white/10 ring-1 ring-accent",
                "px-4 py-2 text-sm text-zinc-900 dark:text-white",
                "bg-accent-soft",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                "focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500",
              ].join(" ")}
            >
              <ClientIcon icon="lucide:mail" className="text-[18px]" />
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default HomeSection;