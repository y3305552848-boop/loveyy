import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { promises } from "../data/content";
import { SectionTitle } from "./Reveal";

// 收起时的轻微纸张倾斜（展开 / 悬停时回正）
const TILT = [-2.2, 1.6, -1.2, 2, -1.8];

function Note({ index, text }) {
  const [open, setOpen] = useState(false);
  const tilt = TILT[index % TILT.length];

  return (
    // 外层只负责“滚动进入”的淡入
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* 内层只负责“展开 / 悬停”的旋转与抬升 */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        initial={false}
        animate={{ rotate: open ? 0 : tilt }}
        whileHover={{ y: -4, rotate: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-[1.1rem] bg-gradient-to-br from-paper to-blush/40 p-6 text-left shadow-note ring-1 ring-line"
      >
        {/* 顶部“胶带” */}
        <span className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rounded-[3px] bg-rose-soft/55 backdrop-blur-sm" />

        <div className="flex items-center justify-between">
          <span className="note-number text-[13px] tracking-wider text-rose-deep">
            纸条 No.{String(index + 1).padStart(2, "0")}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="grid h-7 w-7 place-items-center rounded-full bg-blush/70 text-rose-deep"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
          </motion.span>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="text"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="mt-4 text-[15px] leading-[1.95] text-ink">{text}</p>
            </motion.div>
          ) : (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 block text-[13px] text-ink-faint"
            >
              轻触，展开这一句
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}

export default function Promises() {
  return (
    <section id="promises" className="section-shell px-6 py-20 sm:py-28">
      <SectionTitle title={promises.title} subtitle={promises.subtitle} />

      <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
        {promises.notes.map((text, i) => (
          <div
            key={i}
            className={
              // 让第 5 张（奇数张）在两列布局下居中
              i === promises.notes.length - 1 &&
              promises.notes.length % 2 === 1
                ? "sm:col-span-2 sm:mx-auto sm:w-1/2"
                : ""
            }
          >
            <Note index={i} text={text} />
          </div>
        ))}
      </div>
    </section>
  );
}
