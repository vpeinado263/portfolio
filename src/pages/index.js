import Link from "next/link";
import { NextSeo } from "next-seo";
import { motion } from "framer-motion";
import TypingEffect from "@/components/molecules/TypingEffect";
import Footer from "@/components/organisms/Footer";

export default function Home() {
  return (
    <>
      <NextSeo
        title="Inicio"
        description="Portfolio profesional de Victor Peinado"
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="
          relative isolate flex min-h-screen items-center justify-center
          overflow-hidden px-4 pt-20 pb-10 lg:pt-0
          lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg)
        "
      >
        {/* Nebulosa local del hero: cobalto, fuego y esmeralda. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div
            className="
              animate-float absolute top-1/4 -left-24 h-72 w-72 rounded-full
              bg-cosmic-cobalt/20 blur-[100px] dark:bg-cosmic-cobalt/35
            "
          />
          <div
            className="
              animate-float absolute -top-10 right-0 h-64 w-64 rounded-full
              bg-cosmic-ember/15 blur-[90px] [animation-delay:-6s]
              dark:bg-cosmic-ember/30
            "
          />
          <div
            className="
              animate-float absolute bottom-0 left-1/3 h-80 w-80 rounded-full
              bg-cosmic-emerald/15 blur-[110px] [animation-delay:-11s]
              dark:bg-cosmic-emerald/30
            "
          />

          {/* Constelaciones de la nebulosa. */}
          <svg
            className="
              absolute inset-0 h-full w-full opacity-70 dark:opacity-90
            "
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="cosmic-constellation"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#fcd34d" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            <g
              stroke="url(#cosmic-constellation)"
              strokeWidth="1.2"
              opacity="0.55"
            >
              {/* Mago */}
              <polyline points="180,250 240,180 310,230 285,320 190,315 180,250" />
              <polyline points="240,180 232,108" />
              <polyline points="310,230 384,190" />
              {/* Guerrero */}
              <polyline points="820,150 900,120 962,190 912,262 832,240 820,150" />
              <polyline points="900,120 944,58" />
              <polyline points="962,190 1024,236" />
              {/* Pícaro */}
              <polyline points="420,600 500,552 570,612 540,690 450,692 420,600" />
              <polyline points="500,552 522,488" />
              <polyline points="570,612 630,660" />
              {/* Enlaces entre constelaciones */}
              <polyline
                points="384,190 820,150"
                opacity="0.35"
                strokeDasharray="4 8"
              />
              <polyline
                points="912,262 570,612"
                opacity="0.35"
                strokeDasharray="4 8"
              />
              <polyline
                points="285,320 420,600"
                opacity="0.35"
                strokeDasharray="4 8"
              />
            </g>

            <g>
              <circle cx="180" cy="250" r="3" fill="#fcd34d" />
              <circle
                className="animate-twinkle"
                cx="240"
                cy="180"
                r="3.5"
                fill="#fef3c7"
              />
              <circle cx="310" cy="230" r="2.5" fill="#6ee7b7" />
              <circle cx="285" cy="320" r="2.5" fill="#93c5fd" />
              <circle cx="190" cy="315" r="2" fill="#fef3c7" />
              <circle cx="232" cy="108" r="2.5" fill="#fcd34d" />
              <circle cx="384" cy="190" r="2" fill="#6ee7b7" />

              <circle cx="820" cy="150" r="3" fill="#fcd34d" />
              <circle
                className="animate-twinkle [animation-delay:-1.5s]"
                cx="900"
                cy="120"
                r="3.5"
                fill="#fef3c7"
              />
              <circle cx="962" cy="190" r="2.5" fill="#6ee7b7" />
              <circle cx="912" cy="262" r="2.5" fill="#93c5fd" />
              <circle cx="832" cy="240" r="2" fill="#fef3c7" />
              <circle cx="944" cy="58" r="2" fill="#fcd34d" />
              <circle cx="1024" cy="236" r="2" fill="#6ee7b7" />

              <circle cx="420" cy="600" r="3" fill="#fcd34d" />
              <circle
                className="animate-twinkle [animation-delay:-2.8s]"
                cx="500"
                cy="552"
                r="3.5"
                fill="#6ee7b7"
              />
              <circle cx="570" cy="612" r="2.5" fill="#93c5fd" />
              <circle cx="540" cy="690" r="2" fill="#fef3c7" />
              <circle cx="450" cy="692" r="2" fill="#fcd34d" />
              <circle cx="522" cy="488" r="2" fill="#6ee7b7" />
              <circle cx="630" cy="660" r="2" fill="#93c5fd" />

              {/* Polvo estelar suelto */}
              <circle cx="120" cy="480" r="1.5" fill="#fef3c7" opacity="0.7" />
              <circle cx="720" cy="90" r="1.5" fill="#93c5fd" opacity="0.6" />
              <circle cx="1080" cy="420" r="1.5" fill="#fcd34d" opacity="0.7" />
              <circle cx="760" cy="560" r="1.5" fill="#6ee7b7" opacity="0.6" />
              <circle cx="330" cy="120" r="1.5" fill="#fef3c7" opacity="0.6" />
              <circle cx="1040" cy="700" r="1.5" fill="#93c5fd" opacity="0.7" />
            </g>
          </svg>

          {/* Órbita con dos satélites brillantes. */}
          <div
            className="
              animate-orbit absolute top-1/2 left-1/2 h-[min(82vw,620px)]
              w-[min(82vw,620px)] -translate-x-1/2 -translate-y-1/2 rounded-full
              border border-cosmic-cobalt/15 dark:border-cosmic-cobalt-light/20
            "
          >
            <span
              className="
                absolute top-1/2 -left-1 h-2.5 w-2.5 -translate-y-1/2
                rounded-full bg-cosmic-gold shadow-[0_0_20px_5px_rgba(252,211,77,0.45)]
              "
            />
            <span
              className="
                absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2
                rounded-full bg-cosmic-emerald shadow-[0_0_16px_4px_rgba(16,185,129,0.55)]
              "
            />
          </div>
        </div>

        <motion.div
          className="relative z-10 w-full max-w-4xl text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span
            className="
              mb-2 inline-flex items-center gap-2 rounded-full border
              border-cosmic-cobalt/25 bg-white/70 px-4 py-1.5 font-third
              text-[0.7rem] font-medium tracking-[0.22em] text-cosmic-navy
              uppercase shadow-[0_10px_40px_-20px_rgba(29,78,216,0.7)]
              backdrop-blur dark:border-cosmic-gold/25 dark:bg-white/5
              dark:text-cosmic-gold-light
            "
          >
            <span
              className="
                h-1.5 w-1.5 rounded-full bg-cosmic-emerald
                shadow-[0_0_10px_2px_rgba(16,185,129,0.7)]
              "
              aria-hidden="true"
            />
            Portfolio personal
          </span>

          <TypingEffect
            text="Hola, soy Victor Peinado"
            typingSpeed={75}
            subtitle="Desarrollador Web · Enfermero · Creativo"
          />

          <div className="mt-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="
                group inline-flex items-center justify-center gap-2 rounded-full
                bg-linear-to-r from-cosmic-cobalt via-cosmic-cobalt to-cosmic-emerald-deep
                px-6 py-3 text-sm font-semibold text-white no-underline
                shadow-[0_16px_50px_-18px_rgba(29,78,216,0.9)]
                transition-all duration-300 hover:-translate-y-0.5
                hover:shadow-[0_18px_55px_-16px_rgba(16,185,129,0.85)]
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
              "
            >
              Explorar proyectos
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <Link
              href="/about"
              className="
                inline-flex items-center justify-center rounded-full border
                border-cosmic-cobalt/25 bg-white/60 px-6 py-3 text-sm
                font-semibold text-cosmic-navy no-underline backdrop-blur
                transition-all duration-300 hover:-translate-y-0.5
                hover:border-cosmic-ember/50 hover:bg-white
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold dark:border-cosmic-gold/25
                dark:bg-white/5 dark:text-cosmic-gold-light
                dark:hover:border-cosmic-gold/60 dark:hover:bg-white/10
              "
            >
              Conóceme
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
