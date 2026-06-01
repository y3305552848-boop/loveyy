import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { timeline } from "../data/content";
import { Reveal, SectionTitle } from "./Reveal";

export default function Timeline() {
  const [active, setActive] = useState(0);
  const nodes = timeline.nodes;

  return (
    <section id="timeline" className="section-shell px-6 py-20 sm:py-28">
      <SectionTitle title={timeline.title} subtitle={timeline.subtitle} />

      <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-[minmax(0,1fr)_1.15fr] md:gap-14">
        {/* 左侧：竖向时间轴（节点列表） */}
        <Reveal className="relative">
          {/* 贯穿的竖线 */}
          <span className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-rose-soft via-line to-transparent" />

          <ul className="space-y-1">
            {nodes.map((node, i) => {
              const isActive = i === active;
              return (
                <li key={i}>
                  <button
                    onClick={() => setActive(i)}
                    className="group relative flex w-full items-start gap-4 rounded-2xl py-3 pl-0 pr-3 text-left transition-colors duration-300 hover:bg-paper/60"
                  >
                    {/* 节点圆点 */}
                    <span className="relative mt-1.5 grid h-6 w-6 flex-none place-items-center">
                      <span
                        className={
                          "h-3 w-3 rounded-full ring-4 transition-all duration-300 " +
                          (isActive
                            ? "scale-110 bg-rose ring-rose-soft/60"
                            : "bg-blush ring-cream group-hover:bg-rose-soft")
                        }
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="date-text block text-[12px] tracking-wider text-rose/90">
                        {node.date}
                      </span>
                      <span
                        className={
                          "mt-0.5 block text-[15px] leading-snug transition-colors duration-300 " +
                          (isActive
                            ? "font-medium text-ink"
                            : "text-ink-soft group-hover:text-ink")
                        }
                      >
                        {node.title}
                      </span>

                      {/* 手机端：当前节点在下方就地展开详情 */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            key="m-detail"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="block overflow-hidden md:hidden"
                          >
                            <span className="mt-2 block rounded-2xl bg-paper p-4 shadow-soft ring-1 ring-line">
                              <span className="block text-[13.5px] font-medium text-rose-deep">
                                {node.subtitle}
                              </span>
                              <span className="mt-2 block text-[14px] leading-[1.95] text-ink/85">
                                {node.body}
                              </span>
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* 右侧：详情面板（桌面端） */}
        <div className="hidden md:block">
          <div className="sticky top-24">
            <AnimatePresence mode="wait">
              <motion.article
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[1.5rem] bg-paper p-9 shadow-card ring-1 ring-line"
              >
                <p className="date-text text-[13px] uppercase tracking-[0.18em] text-rose">
                  {nodes[active].date}
                </p>
                <h3 className="section-title mt-3 text-2xl leading-snug text-ink">
                  {nodes[active].title}
                </h3>
                <p className="mt-3 text-[15px] font-medium text-rose-deep">
                  {nodes[active].subtitle}
                </p>
                <div className="hairline my-6 w-14" />
                <p className="text-[15.5px] leading-[2.05] text-ink/85">
                  {nodes[active].body}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
