import Section from "@/components/shared/Section";
import ProjectCard from "@/components/projects/ProjectCard";

const ProjectsSection = () => {
  return (
    <Section id="projects">
      <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white mb-5">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        <ProjectCard
          title="Portfolio Website"
          description="Personal portfolio built with Next.js 16 and Tailwind v4, featuring a dynamic island-like BottomNav and dark mode."
          github="https://github.com/your/repo"
          demo="https://your-portfolio-demo.com"
          image="/project-1.jpg"
        />
        <ProjectCard
          title="Dashboard UI"
          description="Responsive dashboard with charts and widgets, focusing on performance and accessibility."
          github="https://github.com/your/repo"
          demo="https://your-dashboard-demo.com"
          image="/project-2.jpg"
        />
        <ProjectCard
          title="Component Library"
          description="Reusable UI components with theming support and composition-friendly APIs."
          github="https://github.com/your/repo"
          demo="https://your-components-demo.com"
          image="/project-3.jpg"
        />
      </div>
    </Section>
  );
};

export default ProjectsSection;