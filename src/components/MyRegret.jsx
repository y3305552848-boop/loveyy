import { motion } from "framer-motion";
import { regret } from "../data/content";
import { SectionTitle } from "./Reveal";

export default function MyRegret() {
  return (
    <section id="regret" className="section-shell px-6 py-20 sm:py-28">
      <SectionTitle title={regret.title} subtitle={regret.subtitle} />

      <div className="mx-auto mt-14 max-w-2xl space-y-4">
        {regret.cards.map((card, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex gap-5 rounded-[1.2rem] border border-line bg-paper/80 p-6 shadow-soft sm:p-7"
          >
            <span className="number-text flex-none text-[20px] leading-none text-rose-soft">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h3 className="section-title text-[1.05rem] leading-snug text-ink">
                {card.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[2] text-ink-soft">
                {card.body}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
