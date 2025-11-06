import Section from "@/components/shared/Section";
import Image from "next/image";

const AboutSection = () => {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-stretch">
        <div className="flex flex-col gap-5">
          <div
            className={`
              rounded-2xl border border-black/5 dark:border-white/10
              bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/5
              p-5 sm:p-6
            `}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white">About Me</h2>
            <p className="mt-3 text-zinc-700 dark:text-zinc-200 leading-relaxed">
              I’m a passionate developer who enjoys building delightful user experiences and robust systems.
              With a strong focus on performance and clean code, I’ve worked on several projects from concept
              to production, collaborating with designers and backend engineers.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div
              className={`
                rounded-2xl border border-black/5 dark:border-white/10
                bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/5
                p-4 sm:p-5 text-center
              `}
            >
              <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Country</p>
              <p className="mt-1 text-sm sm:text-base font-medium text-zinc-900 dark:text-white">Indonesia</p>
            </div>
            <div
              className={`
                rounded-2xl border border-black/5 dark:border-white/10
                bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/5
                p-4 sm:p-5 text-center
              `}
            >
              <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Education</p>
              <p className="mt-1 text-sm sm:text-base font-medium text-zinc-900 dark:text-white">Informatics</p>
            </div>
            <div
              className={`
                rounded-2xl border border-black/5 dark:border-white/10
                bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/5
                p-4 sm:p-5 text-center
              `}
            >
              <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Projects</p>
              <p className="mt-1 text-sm sm:text-base font-medium text-zinc-900 dark:text-white">12+</p>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div
            className={`
              h-full rounded-2xl overflow-hidden
              border border-black/5 dark:border-white/10
              bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/5
            `}
          >
            <div className="relative h-full min-h-[360px]">
              <Image src="/profile.jpg" alt="Profile photo" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;