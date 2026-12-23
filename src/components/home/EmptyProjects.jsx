import { Fade } from "react-awesome-reveal";
import { PiBuildingsLight } from "react-icons/pi";
import i18next from "i18next";

const EmptyProjects = () => {
  const isArabic = i18next.language === "ar";

  return (
    <Fade triggerOnce duration={1000} direction="up">
      <section className="mx-auto flex max-w-[40rem] flex-col items-center px-[1.5rem] py-6 md:py-12 text-center">
        <div className="relative flex size-28 md:size-36 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-[var(--color-secondary)] opacity-[0.06]" />
          <span className="absolute inset-4 rounded-full bg-[var(--color-secondary)] opacity-10" />
          <PiBuildingsLight
            aria-hidden="true"
            className="relative text-[3rem] md:text-[4rem] text-[var(--color-secondary)]"
          />
        </div>

        <h1
          className={`mt-5 md:mt-8 text-[1.7rem] leading-snug text-[var(--color-primary)] md:text-[2.2rem] ${
            isArabic ? "" : "uppercase tracking-[0.2rem]"
          }`}
        >
          {isArabic ? (
            <>
              لا توجد مشاريع{" "}
              <span className="text-[var(--color-secondary)]">حالياً</span>
            </>
          ) : (
            <>
              No projects{" "}
              <span className="text-[var(--color-secondary)]">yet</span>
            </>
          )}
        </h1>

        <p className="mt-2 md:mt-4 text-[1.1rem] leading-loose text-[var(--color-primary)] opacity-70">
          {isArabic
            ? "ستظهر مشاريعنا هنا فور إضافتها."
            : "Our projects will appear here once they are added."}
        </p>
      </section>
    </Fade>
  );
};

export default EmptyProjects;
