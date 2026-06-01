import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { photoWall } from "../data/content";
import { SectionTitle } from "./Reveal";

// 为缺图准备的几组温柔渐变（按序号轮换，避免占位图都一样）
const PLACEHOLDERS = [
  "from-rose-soft via-blush to-cream",
  "from-sky-soft via-cream to-blush",
  "from-blush via-cream to-sky-soft",
  "from-cream via-rose-soft to-blush",
];

/** 智能图片：加载失败时自动切换为渐变占位图，不报错。 */
function SmartImage({ src, alt, index, fit = "cover" }) {
  const [failed, setFailed] = useState(false);
  const grad = PLACEHOLDERS[index % PLACEHOLDERS.length];

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${grad} text-rose/70`}
      >
        <ImageOff className="h-6 w-6" strokeWidth={1.4} />
        <span className="px-4 text-center text-[12px] text-ink-soft/80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={
        "h-full w-full " +
        (fit === "cover"
          ? "object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
          : "object-contain")
      }
    />
  );
}

export default function PhotoWall() {
  const photos = photoWall.photos;
  const [openIndex, setOpenIndex] = useState(null);
  const isOpen = openIndex !== null;

  const close = () => setOpenIndex(null);
  const prev = () =>
    setOpenIndex((p) => (p - 1 + photos.length) % photos.length);
  const next = () => setOpenIndex((p) => (p + 1) % photos.length);

  // 键盘操作 + 锁定背景滚动
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <section id="photos" className="section-shell px-6 py-20 sm:py-28">
      <SectionTitle title={photoWall.title} subtitle={photoWall.subtitle} />

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, i) => (
          <motion.button
            key={i}
            onClick={() => setOpenIndex(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.55,
              delay: (i % 4) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-blush/40 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-card"
          >
            <SmartImage src={photo.src} alt={photo.title} index={i} />

            {/* 底部渐变，保证文字清晰 */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent opacity-90" />

            {/* 编号 */}
            <span className="photo-number absolute left-3 top-3 rounded-full bg-paper/85 px-2.5 py-1 text-[10px] text-rose-deep backdrop-blur-sm">
              PHOTO {String(i + 1).padStart(2, "0")}
            </span>

            {/* 标题 */}
            <div className="absolute inset-x-0 bottom-0 p-3 text-left">
              <span className="block text-[13px] font-medium leading-snug text-white drop-shadow">
                {photo.title}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* 大图弹窗 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              onClick={close}
              className="absolute inset-0 bg-ink/55 backdrop-blur-md"
            />

            {/* 关闭 */}
            <button
              onClick={close}
              aria-label="关闭"
              className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-ink shadow-soft transition-colors hover:bg-paper"
            >
              <X className="h-5 w-5" strokeWidth={1.7} />
            </button>

            {/* 左右切换 */}
            <button
              onClick={prev}
              aria-label="上一张"
              className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-ink shadow-soft transition-colors hover:bg-paper sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.6} />
            </button>
            <button
              onClick={next}
              aria-label="下一张"
              className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-ink shadow-soft transition-colors hover:bg-paper sm:right-6"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={1.6} />
            </button>

            <motion.figure
              key={openIndex}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.3rem] bg-paper shadow-glow ring-1 ring-line"
            >
              {/* 图片区：object-contain，竖图横图都完整显示、不裁切 */}
              <div className="flex max-h-[64vh] min-h-[40vh] items-center justify-center bg-cream">
                <SmartImage
                  src={photos[openIndex].src}
                  alt={photos[openIndex].title}
                  index={openIndex}
                  fit="contain"
                />
              </div>

              {/* 说明 */}
              <figcaption className="border-t border-line p-5 sm:p-6">
                <p className="photo-number text-[11px] uppercase tracking-[0.2em] text-rose">
                  PHOTO {String(openIndex + 1).padStart(2, "0")}
                </p>
                <h3 className="section-title mt-1.5 text-lg text-ink">
                  {photos[openIndex].title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                  {photos[openIndex].caption}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
