import {motion} from 'motion/react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070A] py-8 text-[#94A3B8]">
      <motion.div
        initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.1}}
        transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
        className="mx-auto flex max-w-7xl flex-col gap-2 px-6 lg:px-10 text-xs sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="font-brand font-extrabold tracking-[-0.03em] text-white">
          INSIGHT. STUDIO
        </span>
        <span>© {new Date().getFullYear()} Insight Studio. Todos os direitos reservados.</span>
      </motion.div>
    </footer>
  );
}
