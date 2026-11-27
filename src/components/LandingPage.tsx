import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

const PHOTOS = "abcdefghijklnoqrtvwyz"
  .split("")
  .map((c) => `/assets/gambar/${c}.${"acegiz".includes(c) ? "webp" : "jpg"}`)
  .concat("/assets/gambar/za.jpg")
  .concat([1, 2, 3, 4, 5, 6].map((n) => `/assets/gambar/zaa${n}.jpeg`));

const QUOTES = [
  {
    source: "The Fault in Our Stars — John Green",
    text: "Kadang aku merasa cinta datang seperti sesuatu yang pelan-pelan menyentuh pintu hidupku, lalu tanpa sadar memenuhi seluruh ruangnya. Kamu adalah hal yang tidak pernah kupikir akan kutemukan, tapi justru menjadi sesuatu yang tak bisa kulepaskan.",
  },
  {
    source: "Jane Eyre — Charlotte Brontë",
    text: "Aku mencintaimu dengan ikatan yang tidak terlihat tetapi selalu ada—lebih kuat dari jarak, lebih dalam dari keraguan.",
  },
  {
    source: "The Notebook — Nicholas Sparks",
    text: "Cinta ini bukan tentang besar atau megahnya momen yang kita lewati, melainkan tentang hal-hal kecil yang menjahit hidup kita bersama.",
  },
  {
    source: "The Alchemist — Paulo Coelho",
    text: "Setiap langkahku, setiap keputusanku, terasa seperti perjalanan panjang yang akhirnya menemukan tujuannya: hatimu.",
  },
  {
    source: "Call Me by Your Name — André Aciman",
    text: "Ada bagian dari dirimu yang mengisi ruang-ruang sunyi dalam diriku, yang tidak pernah kusadari kosong sebelum kamu datang.",
  },
  {
    source: "Norwegian Wood — Haruki Murakami",
    text: "Kamu datang seperti melodi yang samar di malam yang sunyi—perlahan tapi tidak pernah hilang.",
  },
];

const tilt = (i: number) => ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i % 4];

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-14 text-center">
      <p className="font-hand text-2xl text-moss">{kicker}</p>
      <h2 className="font-serif text-4xl font-extrabold text-forest sm:text-5xl">{title}</h2>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4">
      <span className="absolute left-[6%] top-[12%] -rotate-12 text-5xl sm:text-7xl">🌿</span>
      <span className="absolute right-[8%] top-[18%] rotate-12 text-4xl sm:text-6xl">🍃</span>
      <span className="absolute bottom-[14%] left-[10%] text-4xl sm:text-6xl">🌱</span>
      <span className="absolute bottom-[20%] right-[10%] -rotate-6 text-5xl sm:text-7xl">🌸</span>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        className="paper tape max-w-3xl -rotate-1 rounded-sm px-8 py-14 text-center sm:px-16"
      >
        <h1 className="font-serif font-extrabold text-forest">
          <span className="block text-4xl sm:text-6xl md:text-7xl">Happy Birthday 23th</span>
          <span className="mt-4 block font-hand text-5xl font-bold text-moss sm:text-7xl md:text-8xl">
            Renova Andiana Furi
          </span>
        </h1>
      </motion.div>

      <a href="#quotes" aria-label="Scroll ke bawah" className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-forest">
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
}

function Quotes() {
  return (
    <section id="quotes" className="bg-sage-light/60 px-4 py-24">
      <Heading kicker="kutipan kecil" title="Untuk Sayangku" />
      <div className="mx-auto max-w-5xl columns-1 gap-8 sm:columns-2 lg:columns-3">
        {QUOTES.map((q, i) => (
          <motion.figure
            key={q.source}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1 }}
            className={`paper tape mb-10 break-inside-avoid rounded-sm px-6 pb-6 pt-8 ${tilt(i)}`}
          >
            <blockquote className="font-serif text-lg italic leading-relaxed text-ink">“{q.text}”</blockquote>
            <figcaption className="mt-4 font-hand text-xl text-moss">— {q.source}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

// Ucapan dari binatang-binatang di dalam kado (silakan diganti)
const WISHES = [
  { animal: "🐰", text: "Selamat ulang tahun, Rere! 🎉" },
  { animal: "🐻", text: "Semoga sehat selalu ya!" },
  { animal: "🐼", text: "Makin cantik & makin bahagia 💚" },
  { animal: "🦊", text: "Semua mimpimu tercapai tahun ini!" },
  { animal: "🐸", text: "Jangan lupa bahagia terus ya~" },
  { animal: "🐱", text: "Sayang terus sama Mas Nanda ya 😽" },
];

const BURST = Array.from({ length: 18 }, (_, i) => ({
  emoji: i % 3 === 0 ? "🍀" : "⭐",
  angle: (i / 18) * Math.PI * 2,
  dist: 120 + (i % 3) * 35,
}));

function GiftSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="overflow-hidden bg-kraft/40 px-4 py-24">
      <Heading kicker="ada kejutan kecil" title="Kado Buat Kamu" />

      <div className="relative mx-auto grid h-52 w-52 place-items-center">
        {open &&
          BURST.map((p, i) => (
            <motion.span
              key={i}
              aria-hidden
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{
                x: Math.cos(p.angle) * p.dist,
                y: Math.sin(p.angle) * p.dist,
                scale: [0, 1.4, 1],
                opacity: [1, 1, 0],
                rotate: 200,
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="pointer-events-none absolute z-20 text-3xl"
            >
              {p.emoji}
            </motion.span>
          ))}

        <motion.button
          onClick={() => setOpen(true)}
          disabled={open}
          aria-label="Buka kado"
          animate={open ? { scale: 1 } : { scale: [1, 1.12, 1, 1.08, 1] }}
          transition={open ? { duration: 0.3 } : { repeat: Infinity, duration: 1.2, times: [0, 0.15, 0.3, 0.45, 1] }}
          className="relative h-40 w-40"
        >
          {/* tutup kado */}
          <motion.div
            animate={open ? { y: -110, rotate: -30, opacity: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute left-0 top-6 z-10 h-10 w-40 rounded-md bg-forest shadow-md"
          >
            <span className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-paper" />
            <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-5xl">🎀</span>
          </motion.div>
          {/* badan kado */}
          <div className="absolute bottom-0 left-2 h-28 w-36 rounded-b-md bg-moss shadow-lg">
            <span className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-paper" />
          </div>
        </motion.button>
      </div>

      {!open ? (
        <p className="mt-4 text-center font-hand text-2xl text-moss">ketuk kadonya 💚</p>
      ) : (
        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3">
          {WISHES.map((w, i) => (
            <motion.div
              key={w.animal}
              initial={{ opacity: 0, scale: 0, y: -160 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.25, type: "spring", stiffness: 170, damping: 12 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-4 rounded-2xl bg-paper px-3 py-2 text-center font-hand text-xl leading-tight text-forest shadow-md">
                {w.text}
                <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-paper" />
              </div>
              <motion.span
                animate={{ y: [0, -18, 0, -8, 0], rotate: [-14, 14, -14] }}
                transition={{ repeat: Infinity, duration: 0.9 + (i % 3) * 0.15, ease: "easeInOut" }}
                className="inline-block text-5xl sm:text-6xl"
              >
                {w.animal}
              </motion.span>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}

function Memories() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="px-4 py-24">
      <Heading kicker="potongan cerita kita" title="Our Memories" />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 sm:gap-8 md:grid-cols-3 lg:grid-cols-4">
        {PHOTOS.map((url, i) => (
          <motion.button
            key={url}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            viewport={{ once: true }}
            onClick={() => setSelected(url)}
            className={`bg-white p-2 pb-8 shadow-[0_12px_24px_-12px_rgba(46,70,54,0.5)] sm:p-3 sm:pb-10 ${tilt(i)}`}
          >
            <img src={url} alt={`Kenangan ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest/90 p-4"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selected}
              alt="Kenangan"
              className="max-h-[88vh] max-w-full bg-white p-3 shadow-2xl"
            />
            <button aria-label="Tutup" className="absolute right-4 top-4 p-2 text-paper">
              <X className="h-8 w-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function JumpingCats() {
  const cats = ["🐈", "🐈‍⬛", "🐈"];
  return (
    <section className="bg-forest px-4 pb-16 pt-24 text-paper">
      <div className="text-center">
        <p className="font-hand text-2xl text-sage">meong meong</p>
        <h2 className="font-serif text-4xl font-extrabold sm:text-5xl">Ikut Seneng Juga!</h2>
      </div>

      <div className="mx-auto mt-40 flex max-w-xl justify-around">
        {cats.map((c, i) => (
          <div key={c} className="flex flex-col items-center">
            <span className="cat-jump inline-block text-6xl sm:text-7xl" style={{ animationDelay: `${i * 0.25}s` }}>
              {c}
            </span>
            <span
              className="cat-shadow mt-1 h-2 w-14 rounded-full bg-black"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          </div>
        ))}
      </div>
      <div className="mx-auto mt-2 h-1 max-w-2xl rounded-full bg-sage/40" />

      <p className="mt-16 text-center font-hand text-2xl text-sage">dibuat dengan CINTA oleh Mas Nanda</p>
    </section>
  );
}

// Nilai dibuat dari index (bukan acak) supaya tiap daun beda tapi stabil antar render
const LEAVES = Array.from({ length: 16 }, (_, i) => ({
  emoji: ["🍃", "🌸", "🌿", "🍃", "🌸", "🍀"][i % 6],
  left: (i * 37 + 5) % 100,
  fall: 9 + ((i * 7) % 8),
  sway: 2.4 + (i % 4) * 0.6,
  delay: -i * 1.3, // negatif: sudah berjatuhan saat halaman dibuka
  size: 16 + ((i * 5) % 14),
}));

function FallingLeaves() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {LEAVES.map((l, i) => (
        <span
          key={i}
          className="leaf-fall absolute -top-10"
          style={{ left: `${l.left}%`, animationDuration: `${l.fall}s`, animationDelay: `${l.delay}s` }}
        >
          <span
            className="leaf-sway inline-block opacity-90"
            style={{ fontSize: l.size, animationDuration: `${l.sway}s` }}
          >
            {l.emoji}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <FallingLeaves />
      <Hero />
      <Quotes />
      <GiftSection />
      <Memories />
      <JumpingCats />
    </>
  );
}
