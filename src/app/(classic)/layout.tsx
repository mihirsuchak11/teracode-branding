import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChromaticFilters } from "@/components/motion/ChromaticReveal";
import { ChromaticGlareBand } from "@/components/motion/ChromaticGlareBand";

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ChromaticFilters />
      <Header />
      {/* Hairline page frame, as in the original layout: the content column
          is capped at 1600px and centred, so ultra-wide viewports get margin
          on both sides instead of a left-aligned page. The header shares the
          same cap so its logo and CTA line up with the frame edges. */}
      <div className="flex flex-1 flex-col px-4 md:px-10 lg:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col border-x border-border">
          <main className="flex-1 pt-[68px]">{children}</main>
          <Footer />
        </div>
      </div>
      {/* Fixed bottom-of-viewport chromatic band — the original's "glare".
          Last in the body so it sits above the page content it smears. */}
      <ChromaticGlareBand />
    </>
  );
}
