import { useState } from "react";
import { motion } from "framer-motion";

export default function Vinyl({ onStart }: { onStart: () => void }) {
  const [spinning, setSpinning] = useState(false);

  const start = () => {
    if (spinning) return;
    setSpinning(true);
    onStart();
  };

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-4 py-12 text-center">
      <p className="font-hand text-2xl text-moss">sebelum mulai...</p>
      <h1 className="font-serif text-3xl font-extrabold text-forest sm:text-4xl">Putar musiknya dulu</h1>

      {/* turntable */}
      <div className="relative mt-10 aspect-square w-[min(20rem,85vw)] rounded-3xl bg-forest p-4 shadow-[0_24px_40px_-18px_rgba(46,70,54,0.7)]">
        {/* cincin denyut ajakan tap */}
        {!spinning && (
          <motion.span
            aria-hidden
            animate={{ scale: [1, 1.12], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
            className="absolute inset-[8%] rounded-full border-4 border-sage"
          />
        )}

        {/* piringan */}
        <motion.button
          onClick={start}
          aria-label="Putar musik"
          animate={spinning ? { rotate: 360 } : { rotate: 0 }}
          transition={spinning ? { repeat: Infinity, ease: "linear", duration: 2.4 } : { duration: 0 }}
          className="absolute inset-[8%] rounded-full shadow-xl"
          style={{ background: "repeating-radial-gradient(circle, #1d1f1c 0 2px, #2b2e2a 2px 4px)" }}
        >
          <span className="absolute inset-[33%] flex flex-col items-center justify-center gap-1.5 rounded-full bg-sage font-hand text-xl font-bold leading-none text-forest">
            <span>Rere</span>
            <span className="h-2.5 w-2.5 rounded-full bg-paper" />
            <span>23</span>
          </span>
        </motion.button>

        {/* kilau (tidak ikut berputar) */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-[8%] rounded-full bg-[conic-gradient(from_30deg,transparent_0_8%,rgba(255,255,255,0.13)_13%,transparent_18%_58%,rgba(255,255,255,0.13)_63%,transparent_68%)]"
        />

        {/* lengan jarum */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ rotate: spinning ? 24 : 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ transformOrigin: "50% 12px" }}
          className="pointer-events-none absolute right-[7%] top-[5%] flex h-[58%] w-6 flex-col items-center"
        >
          <span className="h-6 w-6 shrink-0 rounded-full bg-sage-light ring-4 ring-moss" />
          <span className="w-1.5 flex-1 rounded-full bg-paper" />
          <span className="h-5 w-4 rounded-sm bg-sage-light" />
        </motion.div>
      </div>

      <p className="mt-8 font-hand text-2xl text-moss">{spinning ? "🎶 lagunya mulai..." : "ketuk piringannya 🎵"}</p>
    </section>
  );
}
