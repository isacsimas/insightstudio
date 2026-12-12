import {useMemo, useState} from 'react';
import {ArrowUpRight, Search, X} from 'lucide-react';
import {motion} from 'motion/react';
import {COMBO_SERVICES, INDIVIDUAL_SERVICES, STUDIO_LINKS} from '../data/studioData';
import {AnimatedCount, AnimatedPrice} from './AnimatedNumber';

type FilterTab = 'all' | 'individual' | 'combo';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const FILTER_TABS: {id: FilterTab; label: string}[] = [
  {id: 'all', label: 'Todos'},
  {id: 'individual', label: 'Serviços'},
  {id: 'combo', label: 'Combos'},
];

export function ServiceCatalog() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredIndividuals = useMemo(() => {
    if (activeTab === 'combo') return [];
    if (!normalizedQuery) return INDIVIDUAL_SERVICES;
    return INDIVIDUAL_SERVICES.filter((s) => s.name.toLowerCase().includes(normalizedQuery));
  }, [activeTab, normalizedQuery]);

  const filteredCombos = useMemo(() => {
    if (activeTab === 'individual') return [];
    if (!normalizedQuery) return COMBO_SERVICES;
    return COMBO_SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(normalizedQuery) ||
        (s.code && s.code.toLowerCase().includes(normalizedQuery))
    );
  }, [activeTab, normalizedQuery]);

  const hasResults = filteredIndividuals.length > 0 || filteredCombos.length > 0;

  return (
    <section id="catalogo" className="border-b border-white/10 bg-[#0B0F16] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Animated Numeric Highlights Strip */}
        <div className="mb-10 grid grid-cols-1 gap-3 border-b border-white/10 pb-8 sm:mb-12 sm:grid-cols-3 sm:gap-4 sm:pb-10">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, delay: 0, ease: EASE_OUT_EXPO}}
            className="rounded-lg border border-white/10 bg-[#10151F] px-5 py-4"
          >
            <p className="text-3xl font-bold tracking-tight text-white">
              <AnimatedCount value={INDIVIDUAL_SERVICES.length} padZero />
            </p>
            <p className="mt-1 text-xs font-medium text-[#A3B3C6]">
              Serviços Individuais disponíveis
            </p>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO}}
            className="rounded-lg border border-white/10 bg-[#10151F] px-5 py-4"
          >
            <p className="text-3xl font-bold tracking-tight text-[#3898D8]">
              <AnimatedCount value={COMBO_SERVICES.length} padZero />
            </p>
            <p className="mt-1 text-xs font-medium text-[#A3B3C6]">
              Combos completos do Studio
            </p>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO}}
            className="rounded-lg border border-white/10 bg-[#10151F] px-5 py-4"
          >
            <p className="text-3xl font-bold tracking-tight text-white">
              <AnimatedPrice value={15} duration={0.6} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#A3B3C6]">
              Valor inicial do catálogo
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Catálogo de Serviços
            </h2>
            <p className="mt-2 text-sm text-[#A3B3C6]">
              Cuidado, estilo e atenção aos detalhes. Confira os serviços e combos disponíveis no
              Insight Studio.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar serviço..."
                aria-label="Filtrar serviço"
                className="h-11 w-full rounded-md border border-white/15 bg-[#07090D] pl-9 pr-8 text-sm text-white placeholder:text-[#64748B] focus:border-[#0D74B8] focus:outline-none sm:h-10 sm:w-48"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar filtro"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Categoria de serviços"
              className="relative grid grid-cols-3 sm:inline-flex items-center rounded-md border border-white/15 bg-[#07090D] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative z-10 rounded px-3.5 py-2 sm:py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#A3B3C6] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="catalog-active-tab"
                        transition={{type: 'spring', stiffness: 440, damping: 36}}
                        className="absolute inset-0 -z-10 rounded bg-[#0D74B8]"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div key={activeTab} className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
          {!hasResults && (
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.3, ease: EASE_OUT_EXPO}}
              className="rounded-lg border border-white/10 bg-[#10151F] p-8 text-center"
            >
              <p className="text-sm font-medium text-white">
                Nenhum item encontrado para &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className="mt-3 text-xs font-semibold text-[#3898D8] underline underline-offset-4 cursor-pointer"
              >
                Mostrar todos os serviços
              </button>
            </motion.div>
          )}

          {filteredIndividuals.length > 0 && (
            <div>
              <motion.h3
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.4, ease: EASE_OUT_EXPO}}
                className="text-sm font-semibold tracking-[0.04em] text-[#A3B3C6]"
              >
                Serviços Individuais
              </motion.h3>

              <div className="mt-4 grid grid-cols-1 gap-x-8 rounded-lg border border-white/10 bg-[#10151F] px-5 py-2 sm:px-6 md:grid-cols-2">
                {filteredIndividuals.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{opacity: 0, y: 14}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.1}}
                    transition={{
                      duration: 0.38,
                      delay: Math.min((index % 4) * 0.04, 0.16),
                      ease: EASE_OUT_EXPO,
                    }}
                    className="group flex items-center justify-between gap-4 border-b border-white/[0.07] py-4 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <span className="text-sm font-medium text-white transition-transform duration-150 group-hover:translate-x-1">
                      {service.name}
                    </span>
                    <AnimatedPrice
                      value={service.price}
                      duration={0.6}
                      className="text-sm font-semibold text-[#3898D8] shrink-0"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {filteredCombos.length > 0 && (
            <div id="combos" className="scroll-mt-24">
              <motion.h3
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.4, ease: EASE_OUT_EXPO}}
                className="text-sm font-semibold tracking-[0.04em] text-[#A3B3C6]"
              >
                Combos
              </motion.h3>

              <div className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#10151F] divide-y divide-white/[0.07]">
                {filteredCombos.map((combo, index) => (
                  <motion.div
                    key={combo.id}
                    initial={{opacity: 0, y: 16}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.1}}
                    transition={{
                      duration: 0.4,
                      delay: Math.min((index % 3) * 0.05, 0.15),
                      ease: EASE_OUT_EXPO,
                    }}
                    className="group flex flex-col gap-2 px-5 py-4 hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
                  >
                    <div className="min-w-0 transition-transform duration-150 group-hover:translate-x-1">
                      <p className="text-sm font-semibold text-white">
                        {combo.code} · {combo.name}
                      </p>
                      {combo.includes && (
                        <p className="mt-1 text-xs text-[#94A3B8]">
                          Inclui: {combo.includes.join(', ').toLowerCase()}
                        </p>
                      )}
                    </div>

                    <AnimatedPrice
                      value={combo.price}
                      duration={0.6}
                      className="text-sm font-semibold text-[#3898D8] shrink-0"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
            className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
          >
            <p className="text-sm text-[#A3B3C6]">
              Pronto para marcar seu horário? Escolha seu canal de preferência.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                href={STUDIO_LINKS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.15, ease: EASE_OUT_EXPO}}
                className="inline-flex min-h-11 flex-1 sm:flex-initial items-center justify-center rounded-md bg-[#0D74B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1387D4]"
              >
                Agendar pelo WhatsApp
              </motion.a>
              <motion.a
                href={STUDIO_LINKS.appBarber}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.15, ease: EASE_OUT_EXPO}}
                className="inline-flex min-h-11 flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#0D74B8] hover:bg-[#0D74B8]/15"
              >
                Agendamento On-line
                <ArrowUpRight className="h-4 w-4 text-[#A3B3C6]" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
