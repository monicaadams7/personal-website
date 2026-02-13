import Animations from "@/components/Animations";
import Carousel from "@/components/Carousel";

const EXPERIENCES = [
  {
    tag: "Research",
    title: "Nathanson Lab, UCLA",
    description:
      "Currently researching pediatric glioblastoma under the Nathanson Lab.",
    cta: "Learn more",
    meta: "2025 — Present",
  },
  {
    tag: "Search Firm",
    title: "Analyst, SCGC Search",
    description:
      "Connecting CS/engineering students and graduates with roles at top venture capital, growth equity, and crossover funds across the full seniority spectrum.",
    cta: "Learn more",
    meta: "2026 — Present",
  },
  {
    tag: "AI · OpenAI",
    title: "ChatGPT Lab, First Cohort",
    description:
      "Selected for the ChatGPT Lab at OpenAI — exploring the intiricacies of AI in education.",
    meta: "OpenAI",
  },
  {
    tag: "Startups",
    title: "Minimis",
    description:
      "Worked at Minimis, a startup building wearable AR sports glasses.",
  },
  {
    tag: "Education",
    title: "UCLA, Physiology",
    description:
      "Third-year student at UCLA studying physiology. Coursework spans human systems, neurophysiology, cadaver labs, physics, mathematics, and the science of how living things work.",
    meta: "B.S. Physiology · Class of 2027",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Animations />

      {/* ═══════ HERO ═══════ */}
      <section className="px-12 pb-12 pt-56 sm:px-24 md:px-40 md:pt-72 lg:px-56 xl:px-72">
        <div className="mx-auto max-w-[620px]">
          <p data-animate="hero" className="text-center font-serif text-[clamp(1.6rem,3.8vw,2.75rem)] leading-[1.45] tracking-tight text-black">
            <span className="smallcaps">Monica Adams</span> is a student and
            scientist. She is a third year at{" "}
            <em>UCLA</em> majoring in physiology, but
            she loves everything related to{" "}
            <a href="#experience" className="pill pill-blue">AI</a>{" "}
            computational biology,{" "}
            <a href="#experience" className="fancy-link">research</a>, and{" "}
            <a href="#experience" className="fancy-link">education</a>.
            She believes tools like AI can solve pressing
            issues&thinsp;&mdash;&thinsp;but she also believes in{" "}
            <em>nature</em>, in the outdoors, in the{" "}
            <em>human experience</em>. Find out about her{" "}
            <a href="#experience" className="pill pill-green">Experience</a>{" "}
            and what she&rsquo;s working on next.
          </p>
        </div>
      </section>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-56 md:h-80" />

      {/* ═══════ LINE ═══════ */}
      <div className="mx-8 sm:mx-20 md:mx-32 lg:mx-48 xl:mx-64">
        <div className="line-draw h-px bg-black/10" />
      </div>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-56 md:h-80" />

      {/* ═══════ SAGAN QUOTE ═══════ */}
      <section data-animate="scroll" className="px-8 sm:px-20 md:px-32 lg:px-48 xl:px-64">
        <div className="mx-auto max-w-[560px] text-center">
          <blockquote className="font-serif text-[clamp(1.3rem,3vw,2.2rem)] leading-[1.5] tracking-tight text-black">
            &ldquo;The cosmos is within us. We are made of star-stuff. We are a
            way for the universe to know itself.&rdquo;
          </blockquote>
          <p className="mt-10 font-serif text-[14px] italic tracking-wider text-gray-mid">
            &mdash; Carl Sagan
          </p>
        </div>
      </section>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-56 md:h-80" />

      {/* ═══════ LINE ═══════ */}
      <div className="mx-8 sm:mx-20 md:mx-32 lg:mx-48 xl:mx-64">
        <div className="line-draw h-px bg-black/10" />
      </div>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-56 md:h-80" />

      {/* ═══════ EXPERIENCE — Continuous carousel ═══════ */}
      <section id="experience">
        <div className="pl-8 sm:pl-20 md:pl-32 lg:pl-48 xl:pl-64">
          <p data-animate="scroll" className="mb-16 font-serif text-[14px] italic text-gray-mid">
            Experience
          </p>
        </div>
        <div data-animate="scroll">
          <Carousel items={EXPERIENCES} />
        </div>
      </section>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-56 md:h-80" />

      {/* ═══════ LINE ═══════ */}
      <div className="mx-8 sm:mx-20 md:mx-32 lg:mx-48 xl:mx-64">
        <div className="line-draw h-px bg-black/10" />
      </div>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-56 md:h-80" />

      {/* ═══════ CONTACT ═══════ */}
      <section id="contact" className="px-8 sm:px-20 md:px-32 lg:px-48 xl:px-64">
        <div className="mx-auto max-w-[620px]">
          <p data-animate="scroll" className="text-center font-serif text-[clamp(1.6rem,3.8vw,2.75rem)] leading-[1.45] tracking-tight text-black">
            Always open to talk! Reach her at{" "}
            <a
              href="mailto:monicaadams205@gmail.com"
              className="fancy-link"
            >
              monicaadams205@gmail.com
            </a>{" "}
            or find her on{" "}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="fancy-link"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </section>

      {/* ═══════ SPACER ═══════ */}
      <div className="h-64 md:h-96" />

      {/* ═══════ PHOTO + SIGN-OFF — bottom right ═══════ */}
      <section data-animate="scroll" className="px-8 pb-48 sm:px-20 md:px-32 lg:px-48 xl:px-64">
        <div className="mr-8 flex justify-end sm:mr-12 md:mr-0">
          <div className="max-w-[240px] sm:max-w-[280px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/monica.png"
              alt="Monica Adams"
              className="w-full grayscale"
            />
            <div className="mt-10 text-right">
              <p className="font-serif text-[clamp(1rem,2vw,1.25rem)] italic leading-relaxed text-black">
                Sincerely,
              </p>
              <p className="mt-1 font-serif text-[clamp(1.5rem,3vw,2.25rem)] tracking-tight text-black">
                Monica
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-black/5 px-8 py-8 sm:px-20 md:px-32 lg:px-48 xl:px-64">
        <div className="flex items-center justify-between">
          <span className="font-serif text-[12px] text-gray-mid">
            &copy; {new Date().getFullYear()} Monica Adams
          </span>
          <span className="font-serif text-[12px] text-gray-mid">
            UCLA &rsquo;27
          </span>
        </div>
      </footer>
    </div>
  );
}
