import { motion } from "framer-motion";
import { longLetter, people } from "../data/content";
import { Reveal } from "./Reveal";

export default function LongLetter() {
  return (
    <section id="letter" className="section-shell px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.6rem] bg-paper px-6 py-10 shadow-card ring-1 ring-line sm:px-12 sm:py-14">
            {/* 顶部装饰 */}
            <div className="mb-8 flex items-center justify-between">
              <span className="number-text text-[11px] uppercase tracking-[0.3em] text-rose">
                A Letter to {people.girl.nickname}
              </span>
              <span className="number-text text-[11px] tracking-[0.2em] text-ink-faint">
                致 · 洋洋
              </span>
            </div>

            <h2 className="section-title text-2xl leading-snug text-ink sm:text-[1.9rem]">
              {longLetter.title}
            </h2>

            <div className="hairline my-8 w-16" />

            {/* 正文：逐段淡入 */}
            <div className="prose-soft space-y-5">
              {longLetter.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(i * 0.04, 0.4),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[15.5px] text-ink/90"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* 落款 */}
            <Reveal delay={0.15}>
              <p className="font-serif-cn mt-10 text-right text-[17px] text-rose-deep">
                {longLetter.signature}
              </p>
            </Reveal>

            {/* 角落柔光 */}
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-blush/40 blur-3xl" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
