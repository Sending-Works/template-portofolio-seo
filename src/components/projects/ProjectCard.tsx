"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  github?: string;
  demo?: string;
  image?: string;
};

const ProjectCard = ({ title, description, github, demo, image }: Props) => {
  return (
    <article
      className={`
        rounded-2xl border border-black/5 dark:border-white/10
        bg-white/80 dark:bg-zinc-900/70
        backdrop-blur-xl shadow-sm ring-1 ring-black/5 overflow-hidden
        flex flex-col
      `}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={title}
          className="w-full h-40 sm:h-48 object-cover"
          loading="lazy"
        />
      ) : null}

      <div className="p-4 sm:p-5 flex flex-col gap-3">
        <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
        <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-200">{description}</p>

        <div className="mt-1 flex items-center gap-2">
          {github ? (
            <Link
              href={github}
              target="_blank"
              rel="noreferrer"
              className={`
                inline-flex items-center gap-2 rounded-full
                border border-black/5 dark:border-white/10
                bg-white/70 dark:bg-zinc-900/60
                ring-1 ring-black/5
                px-3 py-1.5 text-sm text-zinc-900 dark:text-white
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500
              `}
            >
              <Icon icon="lucide:github" className="text-[18px]" />
              GitHub
            </Link>
          ) : null}

          {demo ? (
            <Link
              href={demo}
              target="_blank"
              rel="noreferrer"
              className={`
                inline-flex items-center gap-2 rounded-full
                border border-black/5 dark:border-white/10
                bg-white/70 dark:bg-zinc-900/60
                ring-1 ring-black/5
                px-3 py-1.5 text-sm text-zinc-900 dark:text-white
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500
              `}
            >
              <Icon icon="lucide:external-link" className="text-[18px]" />
              Live Demo
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;