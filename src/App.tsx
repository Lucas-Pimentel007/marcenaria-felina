import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { CheckIcon } from './components/Icons';
import { ensureTrackingPixelLoaded, initTrackingDeferred } from './utils/tracking';

const loadBelowFoldSections = () => import('./components/BelowFoldSections');
const BelowFoldSections = lazy(loadBelowFoldSections);

const loadUpgradeModal = () => import('./components/UpgradeModal');
const UpgradeModal = lazy(loadUpgradeModal);

const HERO_MOCKUP = {
  src: '/images/mockup_principal_630.webp',
  srcSet: '/images/mockup_principal_450.webp 450w, /images/mockup_principal_630.webp 630w',
  width: 630,
  height: 630,
} as const;

const HERO_PROOF = {
  src: '/images/hero_proof_224.webp',
  srcSet: '/images/hero_proof_224.webp 224w',
  width: 224,
  height: 75,
} as const;

export default function App() {
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
  const pendingScrollToPlansRef = useRef(false);

  useEffect(() => {
    return initTrackingDeferred();
  }, []);

  const scrollToPlans = useCallback((e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault();
    ensureTrackingPixelLoaded();
    const target = document.getElementById('planos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      pendingScrollToPlansRef.current = false;
    } else {
      pendingScrollToPlansRef.current = true;
      void loadBelowFoldSections().then(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById('planos');
          if (el && pendingScrollToPlansRef.current) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            pendingScrollToPlansRef.current = false;
          }
        });
      });
    }
  }, []);

  const handleOpenUpgrade = useCallback(() => {
    ensureTrackingPixelLoaded();
    setIsUpgradeOpen(true);
  }, []);

  const handlePrefetchModal = useCallback(() => {
    ensureTrackingPixelLoaded();
    void loadUpgradeModal();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#4A210E] text-white">
      {/* 1. BARRA SUPERIOR PROMOCIONAL */}
      <div className="w-full bg-[#B05600] px-4 py-2.5 text-center">
        <p className="font-display text-xs font-extrabold tracking-wider text-white sm:text-sm">
          OFERTA ESPECIAL • ACESSO IMEDIATO AO MATERIAL DIGITAL
        </p>
      </div>

      <main>
        {/* 2. HERO PRINCIPAL */}
        <section className="bg-[#4A210E] px-4 pb-12 pt-8 text-center sm:pb-16 sm:pt-12">
          <div className="mx-auto max-w-4xl">
            <h1
              className="font-display mx-auto max-w-3xl text-3xl font-black leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              50 PROJETOS VISUAIS DE MARCENARIA{' '}
              <span className="text-[#E87908]">FELINA</span>
            </h1>

            <p
              className="font-display mx-auto mt-4 max-w-3xl text-base font-bold leading-snug text-[#F5D9AC] sm:text-xl md:text-2xl"
              style={{ textWrap: 'balance' }}
            >
              FABRIQUE ARRANHADORES, PLAYGROUNDS E MÓVEIS PARA GATOS COM{' '}
              <span className="text-[#E87908]">
                PROJETOS VISUAIS, MEDIDAS E ORIENTAÇÕES PASSO A PASSO!
              </span>
            </p>

            {/* Mockup Principal - LCP Element (1:1 aspect ratio reserved on container, self-hosted, responsive) */}
            <div className="mx-auto mt-6 aspect-square w-full max-w-[360px] sm:max-w-[520px]">
              <img
                src={HERO_MOCKUP.src}
                srcSet={HERO_MOCKUP.srcSet}
                sizes="(max-width: 640px) 92vw, 520px"
                alt="Mockup completo dos 50 Projetos Visuais de Marcenaria Felina e seis bônus exclusivos"
                width={HERO_MOCKUP.width}
                height={HERO_MOCKUP.height}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="mx-auto aspect-square h-full w-full object-contain"
              />
            </div>

            <div className="mx-auto mt-6 max-w-2xl space-y-3 text-[15px] leading-relaxed text-white/95 sm:text-base">
              <p>
                Tenha em mãos 50 projetos visuais para fabricar móveis e acessórios felinos sem
                precisar começar cada projeto do zero.
              </p>
              <p>
                Consulte medidas, materiais, planos de corte e orientações ilustradas de montagem
                para transformar madeira em peças funcionais, decorativas e com potencial de
                comercialização.
              </p>
              <p className="text-[#F5D9AC]">
                Ideal para quem deseja ampliar seu catálogo, desenvolver novos produtos ou explorar
                oportunidades dentro do mercado pet.
              </p>
            </div>

            {/* Selos pequenos limpos */}
            <div className="font-display mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold tracking-wider text-[#F5D9AC] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 shrink-0" />
                MATERIAL EM PDF
              </span>
              <span aria-hidden="true" className="text-[#F5D9AC]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 shrink-0" />
                ACESSO VITALÍCIO
              </span>
              <span aria-hidden="true" className="text-[#F5D9AC]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 shrink-0" />
                PRONTO PARA IMPRIMIR
              </span>
            </div>

            <p className="mt-5 text-xs font-medium text-white/95 sm:text-sm">
              Pagamento único • Acesso imediato • Compra segura.
            </p>

            <div className="mt-4">
              <a
                href="#planos"
                onClick={scrollToPlans}
                className="font-display inline-flex min-h-[54px] w-full max-w-md items-center justify-center rounded-xl bg-[#B05600] px-7 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D9AC] sm:text-lg"
              >
                QUERO MEUS 50 PROJETOS AGORA
              </a>
            </div>

            <div className="mx-auto mt-7 max-w-md">
              <div className="mx-auto w-28 sm:w-32">
                <img
                  src={HERO_PROOF.src}
                  srcSet={HERO_PROOF.srcSet}
                  sizes="128px"
                  alt="Marceneiros e tutores utilizando projetos visuais de marcenaria felina"
                  width={HERO_PROOF.width}
                  height={HERO_PROOF.height}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-auto w-full object-contain"
                />
              </div>
              <p className="font-display mt-2.5 text-xs font-bold tracking-wide text-[#F5D9AC] sm:text-sm">
                PROJETOS VISUAIS PARA QUEM QUER TIRAR SUAS IDEIAS DO PAPEL
              </p>
            </div>
          </div>
        </section>

        {/* SEÇÕES ABAIXO DA DOBRA (code-split em chunk separado para reduzir JS inicial) */}
        <Suspense fallback={null}>
          <BelowFoldSections
            onScrollToPlans={scrollToPlans}
            onOpenUpgrade={handleOpenUpgrade}
            onPrefetchModal={handlePrefetchModal}
          />
        </Suspense>
      </main>

      {/* POPUP DE UPGRADE DO PLANO BÁSICO (renderizado apenas após clique) */}
      {isUpgradeOpen ? (
        <Suspense fallback={null}>
          <UpgradeModal onClose={() => setIsUpgradeOpen(false)} />
        </Suspense>
      ) : null}
    </div>
  );
}
