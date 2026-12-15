"use client"

import { motion } from "framer-motion"

const WORDS = [
  { text: "Abre", className: "font-open-sans-custom not-italic", startX: "-2.35em", midX: "-1.15em", delay: 0.15 },
  { text: "Conversa", className: "font-serif italic", startX: "-3.35em", midX: "-1.65em", delay: 0.5 },
  { text: "Recarga", className: "font-open-sans-custom not-italic", startX: "-3.85em", midX: "-1.9em", delay: 0.85 },
]

export function HeroTitle() {
  return (
    <h1
      id="inicio-titulo"
      className="mb-8 text-balance text-5xl tracking-tight text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)] md:text-6xl lg:text-8xl"
    >
      {WORDS.map((word, index) => (
        <span key={word.text} className={`${word.className} inline-block`}>
          {word.text}
          <motion.span
            initial={{ x: word.startX, y: "0em", opacity: 0.9 }}
            whileInView={{
              x: [word.startX, word.midX, "0em", "0em", "0em"],
              y: ["0em", "-1.1em", "0em", "-0.16em", "0em"],
              opacity: [0.9, 1, 1, 1, 1],
            }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{
              duration: 0.85,
              delay: word.delay,
              times: [0, 0.45, 0.74, 0.88, 1],
              ease: ["easeOut", "easeIn", "easeOut", "easeIn"],
            }}
            className="inline-block"
          >
            .
          </motion.span>
          {index < WORDS.length - 1 && "\u00A0"}
        </span>
      ))}
    </h1>
  )
}