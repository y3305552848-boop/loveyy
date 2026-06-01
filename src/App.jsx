import { useState } from "react";
import Hero from "./components/Hero";
import LetterModal from "./components/LetterModal";
import Timeline from "./components/Timeline";
import HerLove from "./components/HerLove";
import DailyMemories from "./components/DailyMemories";
import MyRegret from "./components/MyRegret";
import PhotoWall from "./components/PhotoWall";
import Promises from "./components/Promises";
import LongLetter from "./components/LongLetter";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";

export default function App() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <div className="app-bg grain relative min-h-screen overflow-x-hidden">
      {/* 内容层 */}
      <main className="relative z-10">
        {/* 1. 首页 Hero */}
        <Hero onOpenLetter={() => setLetterOpen(true)} />

        {/* 3. 我们的时间线 */}
        <Timeline />

        {/* 4. 她的温柔 */}
        <HerLove />

        {/* 5. 那些没有被写进时间线的小事 */}
        <DailyMemories />

        {/* 6. 我的愧疚与反思 */}
        <MyRegret />

        {/* 7. 照片墙 */}
        <PhotoWall />

        {/* 8. 承诺纸条 */}
        <Promises />

        {/* 9. 写给洋洋的长信 */}
        <LongLetter />

        {/* 10. 页脚 */}
        <Footer />
      </main>

      {/* 2. 写给洋洋的话（信件弹窗，由首页按钮打开） */}
      <LetterModal open={letterOpen} onClose={() => setLetterOpen(false)} />

      {/* 11. 右下角音乐播放器 */}
      <MusicPlayer />
    </div>
  );
}
