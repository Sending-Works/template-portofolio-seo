import Section from "@/components/shared/Section";
import ContactForm from "@/components/contact/ContactForm";
import ClientIcon from "@/components/shared/ClientIcon";

const ContactSection = () => {
  return (
    <Section id="contact">
      <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white mb-5">Contact</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div
          className={`
            rounded-2xl border border-black/5 dark:border-white/10
            bg-white/80 dark:bg-zinc-900/70
            backdrop-blur-xl shadow-sm ring-1 ring-black/5
            p-4 sm:p-6
          `}
        >
          <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white">Get in touch</h3>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">You can also reach me via:</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2 text-zinc-800 dark:text-zinc-100">
              <ClientIcon icon="lucide:mail" className="text-[18px]" />
              your.email@example.com
            </li>
            <li className="flex items-center gap-2 text-zinc-800 dark:text-zinc-100">
              <ClientIcon icon="lucide:github" className="text-[18px]" />
              github.com/your
            </li>
            <li className="flex items-center gap-2 text-zinc-800 dark:text-zinc-100">
              <ClientIcon icon="lucide:linkedin" className="text-[18px]" />
              linkedin.com/in/your
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;