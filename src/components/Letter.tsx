import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LETTER } from "../letter";

const LETTER_BODY = LETTER.trim().split(/\n\s*\n/);

export default function Letter({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"closed" | "opening" | "read">("closed");

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => setPhase("read"), 1700);
  };

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-4 py-12">
      <AnimatePresence mode="wait">
        {phase !== "read" ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center"
          >
            <p className="font-hand text-2xl text-moss">untuk kamu</p>
            <h1 className="mb-12 text-center font-serif text-3xl font-extrabold text-forest sm:text-4xl">
              Buka suratnya, sayang
            </h1>

            <motion.button
              onClick={open}
              aria-label="Buka surat"
              animate={phase === "closed" ? { y: [0, -8, 0] } : { y: 0 }}
              transition={phase === "closed" ? { repeat: Infinity, duration: 2.2 } : {}}
              className="relative h-48 w-72 [perspective:900px] sm:h-56 sm:w-80"
            >
              {/* bagian belakang amplop */}
              <div className="absolute inset-0 rounded-md bg-kraft shadow-xl" />

              {/* kertas di dalam */}
              <motion.div
                initial={false}
                animate={{ y: phase === "opening" ? -110 : 0 }}
                transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                className="paper absolute inset-x-4 top-3 bottom-3 z-[1] rounded-sm p-4 text-left font-hand text-xl text-forest"
              >
                Dear Sayangku Rere,
              </motion.div>

              {/* kantong depan */}
              <div className="absolute inset-0 z-[2] rounded-md bg-[#efe2c4] [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />

              {/* tutup amplop */}
              <motion.div
                initial={false}
                animate={{ rotateX: phase === "opening" ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ transformOrigin: "top", zIndex: phase === "opening" ? 0 : 3 }}
                className="absolute inset-x-0 top-0 h-[60%] bg-[#dcc89f] [clip-path:polygon(0_0,100%_0,50%_100%)]"
              />

              {/* segel */}
              {phase === "closed" && (
                <span className="absolute left-1/2 top-[48%] z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-forest text-xl text-paper shadow-md ring-4 ring-moss/40">
                  💚
                </span>
              )}
            </motion.button>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="paper w-full max-w-2xl rounded-sm px-6 py-10 sm:px-14 sm:py-14"
          >
            <div className="lined font-hand text-2xl leading-[2.15rem] text-ink sm:text-[1.7rem]">
              <p className="mb-[2.15rem] text-3xl font-bold text-forest">Dear Sayangku Rere,</p>
              {LETTER_BODY.map((p, i) => (
                <p key={i} className="mb-[2.15rem] whitespace-pre-line">
                  {p}
                </p>
              ))}
              <p className="text-right text-3xl font-bold text-forest">Dear Pacarmu Nanda</p>
            </div>

            <div className="mt-10 text-center">
              <button
                onClick={onDone}
                className="rounded-full bg-forest px-8 py-3 font-sans font-bold text-paper shadow-md transition hover:bg-moss"
              >
                Lanjut ✨
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
