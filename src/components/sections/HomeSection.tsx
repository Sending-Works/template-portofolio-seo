import Section from "@/components/shared/Section";
import ClientIcon from "@/components/shared/ClientIcon";
import Image from "next/image";

const HomeSection = () => {
  return (
    <Section id="home">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
        <div className="order-first">
          <div className="rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/5">
            <div className="relative aspect-[4/4.5] sm:aspect-[4/4] md:aspect-[4/3.5]">
              <Image src="/profile.jpg" alt="Profile photo" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" priority />
            </div>
          </div>
        </div>

        <div className="order-last">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">Hello, I’m</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">Your Name</h1>
          <p className="mt-2 text-lg sm:text-xl font-medium text-zinc-800 dark:text-zinc-100">Frontend Developer</p>
          <p className="mt-4 text-zinc-700 dark:text-zinc-200 leading-relaxed">
            I build modern web apps with Next.js and Tailwind CSS. Some projects include dashboards, landing pages,
            and component libraries with high performance and accessibility in mind.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {/* Tombol accent (filled) */}
            <a href="#projects" className="btn-accent">
              <ClientIcon icon="lucide:folder" className="text-[18px]" />
              View Projects
            </a>
            {/* Chip/ghost dengan surface lembut */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-black/5 dark:border-white/10 ring-1 ring-accent px-4 py-2 text-sm text-zinc-900 dark:text-white bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500"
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