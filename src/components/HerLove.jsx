import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { herLove } from "../data/content";
import { SectionTitle } from "./Reveal";

export default function HerLove() {
  return (
    <section id="her-love" className="section-shell px-6 py-20 sm:py-28">
      <SectionTitle title={herLove.title} subtitle={herLove.subtitle} />

      <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {herLove.cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: (i % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -5 }}
            className="group rounded-[1.3rem] bg-paper p-6 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-card"
          >
            <span className="mb-4 inline-grid h-10 w-10 place-items-center rounded-full bg-blush/70 text-rose transition-colors duration-300 group-hover:bg-rose group-hover:text-white">
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </span>
            <h3 className="section-title text-[1.05rem] leading-snug text-ink">
              {card.title}
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.95] text-ink-soft">
              {card.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
