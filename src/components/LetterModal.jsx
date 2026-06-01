import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { letterModal } from "../data/content";

export default function LetterModal({ open, onClose }) {
  // ESC 关闭 + 打开时锁定背景滚动
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* 背景模糊遮罩 */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-ink/25 backdrop-blur-md"
          />

          {/* 信纸 */}
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[1.4rem] bg-paper p-7 shadow-glow ring-1 ring-line sm:p-10"
          >
            {/* 信纸顶部装饰 */}
            <div className="mb-6 flex items-center justify-between">
              <span className="number-text text-[11px] uppercase tracking-[0.3em] text-rose/80">
                To · 洋洋
              </span>
              <button
                onClick={onClose}
                aria-label="关闭"
                className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-blush/50 hover:text-rose-deep"
              >
                <X className="h-5 w-5" strokeWidth={1.7} />
              </button>
            </div>

            <h3 className="section-title text-balance text-[1.35rem] leading-snug text-ink sm:text-2xl">
              {letterModal.title}
            </h3>

            <div className="hairline my-6 w-16" />

            <p className="text-[15px] leading-[2] text-ink/90">
              {letterModal.body}
            </p>

            <p className="font-serif-cn mt-8 text-right text-[15px] text-rose-deep">
              {letterModal.signature}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
