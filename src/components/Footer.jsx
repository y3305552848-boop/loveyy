import { Heart } from "lucide-react";
import { footer } from "../data/content";
import { Reveal } from "./Reveal";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="section-shell px-6 pb-16 pt-8 text-center">
      <Reveal>
        <div className="hairline mx-auto mb-8 w-24" />
        <Heart
          className="mx-auto mb-4 h-5 w-5 text-rose animate-floaty"
          strokeWidth={1.6}
          fill="currentColor"
        />
        <p className="section-title text-[15px] text-ink">{footer.line1}</p>
        <p className="mt-2 text-[13px] text-ink-faint">{footer.line2}</p>
        <p className="number-text mt-5 text-[11px] tracking-[0.2em] text-ink-faint/80">
          © {year}
        </p>
      </Reveal>
    </footer>
  );
}
