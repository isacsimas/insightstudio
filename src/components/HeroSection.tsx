import {useState} from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import {motion} from 'motion/react';
import {STUDIO_IMAGES, STUDIO_LINKS} from '../data/studioData';

interface HeroSectionProps {
  onExploreCatalog: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection({onExploreCatalog}: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(STUDIO_LINKS.whatsappDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section id="inicio" className="border-b border-white/10 bg-[#07090D]">
      {/* Upper Hero Area with Full-Bleed Barber Background ending cleanly at the dividing line */}
      <div className="relative overflow-hidden border-b border-white/15">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {!heroImgError && (
            <div className="absolute inset-y-0 right-0 w-full lg:w-[78%] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,#000_26%,#000_100%)] [mask-image:linear-gradient(to_right,transparent_0%,#000_26%,#000_100%)]">
              <motion.img
                src={STUDIO_IMAGES.hero}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                initial={{opacity: 0, scale: 1.03}}
                animate={{opacity: 0.92, scale: 1}}
                transition={{duration: 0.85, ease: EASE_OUT_EXPO}}
                className="h-full w-full object-cover object-[28%_22%] sm:object-[25%_22%] will-change-transform"
              />
            </div>
          )}

          {/* Subtle blue studio tint + left legibility gradient keeping the barber bright on the right */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(13,116,184,0.20)_0%,_transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090D] via-[#07090D]/65 via-45% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090D]/75 via-transparent to-[#07090D]/35" />
        </div>

        {/* Foreground Content Over the Image */}
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-24">
          <div className="max-w-xl">
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
              className="inline-block select-none"
            >
              <span className="font-brand block text-3xl font-extrabold leading-none tracking-[-0.04em] text-white sm:text-4xl">
                INSIGHT.
              </span>
              <span className="mt-1 inline-block text-[11px] font-medium tracking-[0.52em] text-[#3898D8]">
                STUDIO
              </span>
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO}}
              className="mt-6 text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance"
            >
              Barbearia com atenção aos detalhes.
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO}}
              className="mt-4 max-w-lg text-base leading-relaxed text-[#D5DEE9]"
            >
              Cada detalhe pensado para valorizar o seu tempo. Acesse nossos canais oficiais abaixo
              ou confira os valores do catálogo.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO}}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href={STUDIO_LINKS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.15, ease: EASE_OUT_EXPO}}
                className="inline-flex min-h-12 flex-1 sm:flex-initial items-center justify-center gap-2 rounded-md bg-[#0D74B8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1387D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Agendar pelo WhatsApp
              </motion.a>

              <motion.button
                type="button"
                onClick={onExploreCatalog}
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.15, ease: EASE_OUT_EXPO}}
                className="inline-flex min-h-12 flex-1 sm:flex-initial items-center justify-center rounded-md border border-white/25 bg-[#07090D]/65 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:border-[#0D74B8] hover:bg-[#0D74B8]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8] cursor-pointer"
              >
                Catálogo de Serviços
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Official Channels Section cleanly below the dividing line */}
      <div id="canais" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-8 sm:py-10">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="mb-4 flex items-center justify-between"
        >
          <h2 className="text-sm font-semibold tracking-[0.06em] text-[#CBD5E1]">
            Canais Oficiais
          </h2>
        </motion.div>

        <div
          aria-label="Acesso rápido aos canais oficiais"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {/* WhatsApp */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.1}}
            transition={{duration: 0.45, delay: 0.02, ease: EASE_OUT_EXPO}}
            whileHover={{y: -3}}
            whileTap={{scale: 0.99}}
            className="flex flex-col justify-between rounded-lg border border-[#3898D8]/60 bg-[#0D74B8] p-4 text-white hover:bg-[#1387D4]"
          >
            <div className="flex items-center justify-between">
              <MessageCircle className="h-5 w-5 text-white" aria-hidden="true" />
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copiar número do WhatsApp"
                className="inline-flex min-h-8 items-center gap-1 rounded px-2.5 py-1 text-[11px] font-medium bg-black/20 text-white hover:bg-black/35 cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    Copiar
                  </>
                )}
              </button>
            </div>
            <a
              href={STUDIO_LINKS.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex items-end justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div>
                <p className="text-sm font-bold">WhatsApp</p>
                <p className="tabular-price mt-0.5 text-xs text-white/90">
                  {STUDIO_LINKS.whatsappDisplay}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-white/90 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* AppBarber */}
          <motion.a
            href={STUDIO_LINKS.appBarber}
            target="_blank"
            rel="noopener noreferrer"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.1}}
            transition={{duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO}}
            whileHover={{y: -3}}
            whileTap={{scale: 0.99}}
            className="group flex flex-col justify-between rounded-lg border border-white/15 bg-[#10151F] p-4 text-white hover:border-[#0D74B8] hover:bg-[#132030] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8]"
          >
            <div className="flex items-center justify-between">
              <Calendar className="h-5 w-5 text-[#3898D8]" aria-hidden="true" />
              <ArrowUpRight
                className="h-4 w-4 text-[#A3B3C6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold">Agendamento On-line</p>
              <p className="mt-0.5 text-xs text-[#A3B3C6]">AppBarber</p>
            </div>
          </motion.a>

          {/* Instagram */}
          <motion.a
            href={STUDIO_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.1}}
            transition={{duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO}}
            whileHover={{y: -3}}
            whileTap={{scale: 0.99}}
            className="group flex flex-col justify-between rounded-lg border border-white/15 bg-[#10151F] p-4 text-white hover:border-[#0D74B8] hover:bg-[#132030] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8]"
          >
            <div className="flex items-center justify-between">
              <Instagram className="h-5 w-5 text-[#3898D8]" aria-hidden="true" />
              <ArrowUpRight
                className="h-4 w-4 text-[#A3B3C6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold">Instagram</p>
              <p className="mt-0.5 text-xs text-[#A3B3C6]">{STUDIO_LINKS.instagramHandle}</p>
            </div>
          </motion.a>

          {/* Nossa Localização */}
          <motion.a
            href={STUDIO_LINKS.googleMapsAndReviews}
            target="_blank"
            rel="noopener noreferrer"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.1}}
            transition={{duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO}}
            whileHover={{y: -3}}
            whileTap={{scale: 0.99}}
            className="group flex flex-col justify-between rounded-lg border border-white/15 bg-[#10151F] p-4 text-white hover:border-[#0D74B8] hover:bg-[#132030] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8]"
          >
            <div className="flex items-center justify-between">
              <MapPin className="h-5 w-5 text-[#3898D8]" aria-hidden="true" />
              <ArrowUpRight
                className="h-4 w-4 text-[#A3B3C6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold">Nossa Localização</p>
              <p className="mt-0.5 text-xs text-[#A3B3C6]">Abrir Google Maps</p>
            </div>
          </motion.a>

          {/* Avalie o Atendimento */}
          <motion.a
            href={STUDIO_LINKS.googleMapsAndReviews}
            target="_blank"
            rel="noopener noreferrer"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.1}}
            transition={{duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO}}
            whileHover={{y: -3}}
            whileTap={{scale: 0.99}}
            className="group flex flex-col justify-between rounded-lg border border-white/15 bg-[#10151F] p-4 text-white hover:border-[#0D74B8] hover:bg-[#132030] sm:col-span-2 lg:col-span-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D74B8]"
          >
            <div className="flex items-center justify-between">
              <Star className="h-5 w-5 text-[#3898D8]" aria-hidden="true" />
              <ArrowUpRight
                className="h-4 w-4 text-[#A3B3C6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold">Avalie o Atendimento</p>
              <p className="mt-0.5 text-xs text-[#A3B3C6]">Avaliar no Google</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
