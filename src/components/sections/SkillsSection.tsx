import Section from "@/components/shared/Section";
import SkillCard from "@/components/skills/SkillCard";

const SkillsSection = () => {
  return (
    <Section id="skills">
      <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white mb-5">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {[
          { icon: "logos:typescript-icon", name: "TypeScript" },
          { icon: "logos:javascript", name: "JavaScript" },
          { icon: "logos:react", name: "React" },
          { icon: "logos:nextjs-icon", name: "Next.js" },
          { icon: "logos:tailwindcss-icon", name: "Tailwind CSS" },
          { icon: "logos:nodejs-icon", name: "Node.js" },
          { icon: "logos:figma", name: "Figma" },
          { icon: "logos:vercel-icon", name: "Vercel" },
        ].map((s) => (
          <SkillCard key={s.name} icon={s.icon} name={s.name} />
        ))}
      </div>
    </Section>
  );
};

export default SkillsSection;