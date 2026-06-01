import { motion } from "framer-motion";
import { dailyMemories } from "../data/content";
import { Reveal, SectionTitle } from "./Reveal";

export default function DailyMemories() {
  return (
    <section
      id="daily-memories"
      className="section-shell px-6 py-20 sm:py-28"
    >
      <SectionTitle
        title={dailyMemories.title}
        subtitle={dailyMemories.subtitle}
      />

      <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
        {dailyMemories.cards.map((card, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: (i % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative overflow-hidden rounded-[1.3rem] bg-paper p-6 shadow-soft ring-1 ring-line sm:p-7"
          >
            {/* 左上角的柔色竖条 */}
            <span className="absolute left-0 top-6 h-9 w-1 rounded-r-full bg-rose-soft" />

            <div className="mb-3 flex items-center gap-3">
              <span className="number-text grid h-8 w-8 place-items-center rounded-full bg-blush/60 text-[13px] text-rose-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="number-text text-[11px] uppercase tracking-[0.28em] text-ink-faint">
                小事 · little things
              </span>
            </div>

            <h3 className="section-title text-[1.08rem] leading-snug text-ink">
              {card.title}
            </h3>
            <p className="mt-3 text-[14.5px] leading-[2] text-ink-soft">
              {card.body}
            </p>
          </motion.article>
        ))}
      </div>

      {/* 结尾总结 */}
      <Reveal delay={0.1}>
        <div className="mx-auto mt-14 max-w-2xl text-center">
          <span className="font-serif-cn block text-5xl leading-none text-rose-soft">
            “
          </span>
          <p className="-mt-3 text-[15.5px] leading-[2.1] text-ink/85">
            {dailyMemories.outro}
          </p>
          <div className="hairline mx-auto mt-7 w-20" />
        </div>
      </Reveal>
    </section>
  );
}
