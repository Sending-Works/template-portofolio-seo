type Props = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

const Section = ({ id, className, children }: Props) => {
  return (
    <section
      id={id}
      className={[
        // Tinggi hampir full-screen, sisakan peek + ruang bottom nav
        "min-h-[calc(100dvh-var(--peek-next,56px)-calc(var(--bottom-nav-size,44px)+3.25rem))]",
        // Pusatkan vertikal
        "flex items-center",
        className ?? "",
      ].join(" ")}
    >
      <div className="mx-auto w-full max-w-5xl px-4">
        {children}
      </div>
    </section>
  );
};

export default Section;