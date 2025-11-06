type Props = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

const Section = ({ id, className, children }: Props) => {
  return (
    <section
      id={id}
      className={`py-14 sm:py-16 md:py-20 px-4 ${className ?? ""}`}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
};

export default Section;