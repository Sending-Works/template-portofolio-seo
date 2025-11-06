"use client";

import { Icon } from "@iconify/react";

type Props = {
  icon: string;
  name: string;
};

const SkillCard = ({ icon, name }: Props) => {
  return (
    <div
      className={`
        rounded-2xl border border-black/5 dark:border-white/10
        bg-white/80 dark:bg-zinc-900/70
        backdrop-blur-xl shadow-sm ring-1 ring-black/5
        px-4 py-3 flex items-center gap-3
      `}
    >
      <Icon icon={icon} className="text-[20px] sm:text-[22px] md:text-[24px] text-zinc-900 dark:text-white" />
      <span className="text-sm md:text-base text-zinc-800 dark:text-zinc-100">{name}</span>
    </div>
  );
};

export default SkillCard;