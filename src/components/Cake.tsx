import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function Candle({ digit, lit, onBlow }: { digit: string; lit: boolean; onBlow: () => void }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-14 w-10 place-items-end justify-center">
        <AnimatePresence>
          {lit ? (
            <motion.button
              key="flame"
              onClick={onBlow}
              aria-label={`Tiup lilin ${digit}`}
              exit={{ scale: 0, opacity: 0 }}
              className="flame h-10 w-6 cursor-pointer rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-[radial-gradient(circle_at_50%_75%,#fffbe0_0_20%,#ffd54a_45%,#ff8a1f_80%)] shadow-[0_0_22px_8px_rgba(255,190,70,0.55)]"
            />
          ) : (
            <motion.span
              key="smoke"
              initial={{ y: 0, opacity: 0.7, scale: 0.6 }}
              animate={{ y: -40, opacity: 0, scale: 1.6 }}
              transition={{ duration: 1.6 }}
              className="absolute bottom-0 h-6 w-6 rounded-full bg-stone-400/60 blur-sm"
            />
          )}
        </AnimatePresence>
      </div>
      <div className="h-3 w-0.5 bg-ink" />
      <span
        className="-mt-2 select-none font-serif text-[min(7.5rem,32vw)] font-extrabold leading-none text-transparent [-webkit-text-stroke:3px_var(--color-forest)] sm:text-[9rem]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--color-paper) 0 10px, var(--color-sage) 10px 20px)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        {digit}
      </span>
    </div>
  );
}

export default function Cake({ onDone }: { onDone: () => void }) {
  const [lit, setLit] = useState({ "2": true, "3": true });
  const allOut = !lit["2"] && !lit["3"];

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-12">
      <p className="font-hand text-2xl text-moss">make a wish dulu ya...</p>
      <h1 className="text-center font-serif text-3xl font-extrabold text-forest sm:text-4xl">
        {allOut ? "Semoga terkabul semua 🤍" : "Tiup lilinnya!"}
      </h1>
      <p className="mt-2 text-sm text-moss">ketuk api di atas angka 2 dan 3</p>

      <div className="relative mt-10 flex flex-col items-center">
        {/* lilin */}
        <div className="relative z-10 -mb-6 flex items-end gap-2">
          {(["2", "3"] as const).map((d) => (
            <Candle key={d} digit={d} lit={lit[d]} onBlow={() => setLit((l) => ({ ...l, [d]: false }))} />
          ))}
        </div>

        {/* kue tingkat atas */}
        <div className="relative h-20 w-[min(16rem,70vw)] rounded-t-3xl bg-paper shadow-inner sm:w-72">
          <div className="absolute inset-x-0 -bottom-4 h-5 bg-[radial-gradient(circle_at_50%_0,var(--color-paper)_11px,transparent_12px)] bg-[length:26px_20px] bg-repeat-x" />
          <div className="absolute inset-x-6 top-3 flex justify-between text-lg">
            <span>🍓</span><span>🌿</span><span>🍓</span><span>🌿</span><span>🍓</span>
          </div>
        </div>
        {/* kue tingkat bawah */}
        <div className="relative h-24 w-[min(20rem,86vw)] rounded-t-2xl bg-sage sm:w-96">
          <div className="absolute inset-x-0 top-10 h-2 bg-[repeating-linear-gradient(90deg,var(--color-paper)_0_8px,transparent_8px_16px)] opacity-70" />
        </div>
        {/* piring */}
        <div className="h-4 w-[min(21rem,92vw)] rounded-full bg-forest shadow-lg sm:w-[27rem]" />
      </div>

      <AnimatePresence>
        {allOut && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            onClick={onDone}
            className="mt-10 rounded-full bg-forest px-8 py-3 font-bold text-paper shadow-md transition hover:bg-moss"
          >
            Ada surat buat kamu 💌
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
