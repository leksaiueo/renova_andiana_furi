import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

// 32 emoji unik -> 64 kartu (8x8)
const EMOJIS = [..."🌿🌵🌸🌻🌹🍓🍒🍑🍋🍉🍇🥑🍰🧁🍩🍪🎂🎁🎈🎀💌💚🐱🐰🐻🐼🦊🐸🐥🦋🐞🌈"];

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MemoryGame({ onDone }: { onDone: () => void }) {
  const deck = useMemo(() => shuffle([...EMOJIS, ...EMOJIS]), []);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const won = matched.size === EMOJIS.length;

  useEffect(() => {
    if (!won) return;
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [won, onDone]);

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || matched.has(deck[i])) return;
    if (open.length === 0) return setOpen([i]);
    setMoves((m) => m + 1);
    if (deck[open[0]] === deck[i]) {
      setMatched((m) => new Set(m).add(deck[i]));
      setOpen([]);
    } else {
      setOpen([open[0], i]);
      setTimeout(() => setOpen([]), 650);
    }
  };

  return (
    <section className="flex min-h-dvh select-none flex-col items-center justify-center px-1.5 py-8 sm:px-4 sm:py-10">
      <p className="font-hand text-2xl text-moss">level 1</p>
      <h1 className="text-center font-serif text-3xl font-extrabold text-forest sm:text-4xl">
        Cocokkan semua pasangannya!
      </h1>
      <p className="mt-2 text-sm font-semibold text-moss">
        {matched.size}/{EMOJIS.length} pasangan · {moves} langkah
      </p>

      <div className="paper mt-5 w-full max-w-[560px] rounded-sm p-2 sm:p-4">
        <div className="grid grid-cols-8 gap-1 sm:gap-2">
          {deck.map((emoji, i) => {
            const isMatched = matched.has(emoji);
            const shown = isMatched || open.includes(i);
            return (
              <button
                key={i}
                onClick={() => flip(i)}
                aria-label={shown ? emoji : "kartu tertutup"}
                className="aspect-square [perspective:400px]"
              >
                <motion.div
                  animate={{ rotateY: shown ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full [transform-style:preserve-3d]"
                >
                  <span className="absolute inset-0 grid place-items-center rounded-md bg-moss text-xs text-sage-light shadow-sm [backface-visibility:hidden] hover:bg-forest sm:text-sm">
                    ✿
                  </span>
                  <span
                    className={`absolute inset-0 grid place-items-center rounded-md text-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] sm:text-3xl ${
                      isMatched ? "bg-sage-light opacity-70" : "bg-paper ring-2 ring-moss"
                    }`}
                  >
                    {emoji}
                  </span>
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>

      {won ? (
        <motion.p
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-6 font-hand text-3xl text-forest"
        >
          Yeay, berhasil! 💚
        </motion.p>
      ) : (
        <button
          onClick={onDone}
          className="mt-6 rounded-full border-2 border-dashed border-moss bg-paper/70 px-6 py-2.5 font-hand text-2xl text-forest transition hover:bg-sage-light active:scale-95"
        >
          Tekan ini biar gak capek 😴
        </button>
      )}
    </section>
  );
}
