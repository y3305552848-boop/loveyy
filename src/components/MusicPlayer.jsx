import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause } from "lucide-react";
import { music } from "../data/content";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  // 音乐文件是否可用（不可用也不会让页面报错）
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => setPlaying(false);
    const onError = () => {
      setAvailable(false);
      setPlaying(false);
    };
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        // 浏览器禁止自动播放，这里是“用户点击”后才播放，符合规则
        await audio.play();
        setPlaying(true);
      }
    } catch {
      // 播放失败（如缺少文件）时静默处理，不影响页面
      setPlaying(false);
      setAvailable(false);
    }
  };

  return (
    <>
      {/* loop 循环播放；preload metadata 以便尽早探测文件是否存在 */}
      <audio ref={audioRef} src={music.src} loop preload="metadata" />

      <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
        <button
          onClick={toggle}
          aria-label={playing ? "暂停音乐" : "播放音乐"}
          title={
            available
              ? playing
                ? "暂停音乐"
                : "播放背景音乐"
              : "暂无音乐文件"
          }
          className="relative grid h-12 w-12 place-items-center rounded-full bg-paper/90 text-rose-deep shadow-card ring-1 ring-line backdrop-blur-md transition-colors duration-300 hover:bg-paper sm:h-14 sm:w-14"
        >
          {/* 播放时的柔和波纹 */}
          {playing && (
            <>
              <span className="absolute inset-0 rounded-full bg-rose/30 animate-ripple" />
              <span
                className="absolute inset-0 rounded-full bg-rose/20 animate-ripple"
                style={{ animationDelay: "1.2s" }}
              />
            </>
          )}

          <motion.span
            animate={playing ? { rotate: 360 } : { rotate: 0 }}
            transition={
              playing
                ? { repeat: Infinity, duration: 9, ease: "linear" }
                : { duration: 0.3 }
            }
            className="relative z-10 grid place-items-center"
          >
            {playing ? (
              <Pause className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={1.8} />
            ) : (
              <Music className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={1.8} />
            )}
          </motion.span>
        </button>
      </div>
    </>
  );
}
