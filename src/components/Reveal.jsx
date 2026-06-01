import { motion } from "framer-motion";

/**
 * 通用滚动淡入容器。
 * 元素进入视口时，温柔地从下方淡入一次（不重复触发）。
 */
export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * 统一的小节标题（小标 + 主标题 + 副标题 + 柔和分隔线）。
 */
export function SectionTitle({ kicker, title, subtitle, align = "center" }) {
  const isCenter = align === "center";
  return (
    <div
      className={
        "max-w-2xl " + (isCenter ? "mx-auto text-center" : "text-left")
      }
    >
      {kicker && (
        <Reveal>
          <p className="number-text mb-3 text-[11px] uppercase tracking-[0.32em] text-rose/80">
            {kicker}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="section-title text-2xl leading-snug text-ink sm:text-3xl md:text-[2.1rem]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12}>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            {subtitle}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.18}>
        <div
          className={
            "hairline mt-7 " + (isCenter ? "mx-auto w-24" : "w-24")
          }
        />
      </Reveal>
    </div>
  );
}
