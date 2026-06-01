import { motion } from "framer-motion";
import { ArrowDown, Heart, Mail } from "lucide-react";
import { hero } from "../data/content";

export default function Hero({ onOpenLetter }) {
  const scrollToTimeline = () => {
    document
      .getElementById("timeline")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // 入场动画的节奏
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.18, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24"
    >
      {/* 柔和光影：模糊的暖色 / 淡蓝色块，营造电影感 */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush/60 blur-3xl animate-floaty" />
        <div
          className="absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-sky-soft/70 blur-3xl animate-floaty"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-soft/40 blur-3xl animate-floaty"
          style={{ animationDelay: "3s" }}
        />
        {/* 顶部一束很淡的光 */}
        <div className="absolute left-1/2 top-0 h-[55vh] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.65),transparent_60%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-2xl text-center"
      >
        {/* 小标 */}
        <motion.div variants={item} className="mb-6 flex items-center justify-center gap-3">
          <span className="hairline w-10" />
          <span className="number-text inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.34em] text-rose">
            <Heart className="h-3.5 w-3.5" strokeWidth={1.6} />
            {hero.kicker}
          </span>
          <span className="hairline w-10" />
        </motion.div>

        {/* 主标题 */}
        <motion.h1
          variants={item}
          className="section-title text-balance text-[1.75rem] leading-tight text-ink sm:text-4xl md:text-[2.9rem]"
        >
          {hero.title}
        </motion.h1>

        {/* 正文 */}
        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-md text-[15px] leading-loose text-ink"
        >
          {hero.paragraphs[0]}
        </motion.p>
        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-lg text-[14px] leading-loose text-ink-soft"
        >
          {hero.paragraphs[1]}
        </motion.p>

        {/* 按钮 */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <button
            onClick={scrollToTimeline}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose px-7 py-3.5 text-[15px] font-medium text-white shadow-soft transition-all duration-300 hover:bg-rose-deep hover:shadow-card active:scale-[0.98] sm:w-auto"
          >
            {hero.buttons.timeline}
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" strokeWidth={1.8} />
          </button>
          <button
            onClick={onOpenLetter}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose/40 bg-paper/70 px-7 py-3.5 text-[15px] font-medium text-rose-deep backdrop-blur-sm transition-all duration-300 hover:border-rose hover:bg-paper active:scale-[0.98] sm:w-auto"
          >
            <Mail className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.8} />
            {hero.buttons.letter}
          </button>
        </motion.div>
      </motion.div>

      {/* 向下滚动提示 */}
      <motion.button
        onClick={scrollToTimeline}
        aria-label="向下滚动"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-ink-faint transition-colors hover:text-rose"
      >
        <ArrowDown className="h-5 w-5 animate-floaty" strokeWidth={1.5} />
      </motion.button>
    </section>
  );
}
