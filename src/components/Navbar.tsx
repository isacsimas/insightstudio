import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';
import {STUDIO_LINKS} from '../data/studioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090D]/[0.97]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 lg:px-10 py-4">
        <a
          href="#inicio"
          className="font-brand text-lg font-extrabold tracking-[-0.04em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D74B8]"
        >
          INSIGHT. STUDIO
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A3B3C6]"
        >
          <a
            href="#inicio"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 decoration-[#0D74B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D74B8]"
          >
            Início
          </a>
          <a
            href="#catalogo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 decoration-[#0D74B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D74B8]"
          >
            Serviços
          </a>
          <a
            href="#combos"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 decoration-[#0D74B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D74B8]"
          >
            Combos
          </a>
          <a
            href="#canais"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4 decoration-[#0D74B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D74B8]"
          >
            Canais
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href={STUDIO_LINKS.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{y: -1}}
            whileTap={{scale: 0.98}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0D74B8] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1387D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8]"
          >
            Agendar Horário
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white md:hidden hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{scaleX}}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#0D74B8] to-[#3898D8] will-change-transform"
      />

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0F16] px-6 py-4 md:hidden">
          <nav aria-label="Menu móvel" className="flex flex-col gap-1">
            <a
              href="#inicio"
              onClick={handleLinkClick}
              className="flex min-h-11 items-center text-sm font-medium text-[#CBD5E1] hover:text-white"
            >
              Início
            </a>
            <a
              href="#catalogo"
              onClick={handleLinkClick}
              className="flex min-h-11 items-center text-sm font-medium text-[#CBD5E1] hover:text-white"
            >
              Serviços
            </a>
            <a
              href="#combos"
              onClick={handleLinkClick}
              className="flex min-h-11 items-center text-sm font-medium text-[#CBD5E1] hover:text-white"
            >
              Combos
            </a>
            <a
              href="#canais"
              onClick={handleLinkClick}
              className="flex min-h-11 items-center text-sm font-medium text-[#CBD5E1] hover:text-white"
            >
              Canais e Localização
            </a>
            <div className="mt-3 border-t border-white/10 pt-3">
              <a
                href={STUDIO_LINKS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex min-h-11 items-center justify-center rounded-md bg-[#0D74B8] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Agendar pelo WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
