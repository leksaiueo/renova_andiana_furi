import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Vinyl from "./components/Vinyl";
import MemoryGame from "./components/MemoryGame";
import Cake from "./components/Cake";
import Letter from "./components/Letter";
import LandingPage from "./components/LandingPage";

// Playlist: diputar berurutan, habis lagu terakhir balik ke awal.
// Ganti src dengan file di /public/assets/music atau URL langsung ke file audio.
const SONGS = ["/assets/music/jatuh_suka.mp3", "/assets/music/komang.mp3", "/assets/music/sepatu.mp3"];

type Step = "song" | "game" | "cake" | "letter" | "landing";

function App() {
  const [step, setStep] = useState<Step>("song");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackRef = useRef(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const play = (i: number) => {
    const audio = audioRef.current!;
    trackRef.current = i;
    audio.src = SONGS[i];
    audio.play().then(() => setPlaying(true), () => setPlaying(false));
  };

  const start = () => {
    play(0);
    setTimeout(() => setStep("game"), 2200);
  };

  const toggle = () => {
    const audio = audioRef.current!;
    if (audio.paused) audio.play().then(() => setPlaying(true));
    else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} onEnded={() => play((trackRef.current + 1) % SONGS.length)} />

      <main key={step} className="page-in">
        {step === "song" && <Vinyl onStart={start} />}
        {step === "game" && <MemoryGame onDone={() => setStep("cake")} />}
        {step === "cake" && <Cake onDone={() => setStep("letter")} />}
        {step === "letter" && <Letter onDone={() => setStep("landing")} />}
        {step === "landing" && <LandingPage />}
      </main>

      {step !== "song" && (
        <button
          onClick={toggle}
          aria-label={playing ? "Pause lagu" : "Putar lagu"}
          className="fixed bottom-4 left-4 z-50 grid h-12 w-12 place-items-center rounded-full bg-forest text-paper shadow-lg transition hover:bg-moss active:scale-95"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>
      )}
    </>
  );
}

export default App;
