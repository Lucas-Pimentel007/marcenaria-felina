import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  AudienceIcon,
  CheckIcon,
  ChevronDownIcon,
  ShieldSmallIcon,
  XCircleIcon,
} from './components/Icons';
import { ProjectCarousel } from './components/ProjectCarousel';
import { SafeImage } from './components/SafeImage';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  ASSETS,
  AUDIENCE_CARDS,
  BASIC_PLAN_ITEMS,
  BONUSES,
  COMPLETE_PLAN_ITEMS,
  DELIVERABLES,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  WHAT_YOU_FIND,
} from './data/salesContent';
import {
  buildCheckoutUrl,
  initTrackingDeferred,
  trackInitiateCheckout,
} from './utils/tracking';

const loadUpgradeModal = () => import('./components/UpgradeModal');
const UpgradeModal = lazy(loadUpgradeModal);

export default function App() {
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  useEffect(() => {
    return initTrackingDeferred();
  }, []);

  const scrollToPlans = useCallback((e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault();
    const target = document.getElementById('planos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const prefetchModal = useCallback(() => {
    void loadUpgradeModal();
  }, []);

  const completeCheckoutUrl = buildCheckoutUrl('complete');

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

            {/* Mockup Principal - LCP Element (1:1 aspect ratio, self-hosted, responsive) */}
            <div className="mx-auto mt-6 max-w-[360px] sm:max-w-[520px]">
              <SafeImage
                src={ASSETS.heroMockup.src}
                srcSet={ASSETS.heroMockup.srcSet}
                sizes="(max-width: 640px) 92vw, 520px"
                alt="Mockup completo dos 50 Projetos Visuais de Marcenaria Felina e seis bônus exclusivos"
                width={ASSETS.heroMockup.width}
                height={ASSETS.heroMockup.height}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="mx-auto aspect-square h-auto w-full object-contain"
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
                <SafeImage
                  src={ASSETS.heroProof.src}
                  srcSet={ASSETS.heroProof.srcSet}
                  sizes="128px"
                  alt="Marceneiros e tutores utilizando projetos visuais de marcenaria felina"
                  width={ASSETS.heroProof.width}
                  height={ASSETS.heroProof.height}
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

        {/* 3. CARROSSEL DE DEMONSTRAÇÃO DOS PROJETOS */}
        <ProjectCarousel />

        {/* 4. O QUE VOCÊ ENCONTRA NO MATERIAL */}
        <section className="bg-[#783B12] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2
              className="font-display mx-auto max-w-4xl text-center text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              O QUE VOCÊ ENCONTRA NOS 50 PROJETOS VISUAIS DE MARCENARIA FELINA
            </h2>

            <div className="mt-8 grid items-center gap-8 md:mt-10 md:grid-cols-2 md:gap-10">
              {/* Esquerda no desktop, primeiro no mobile */}
              <div className="mx-auto w-full overflow-hidden rounded-xl border border-[#C47A2C]/60 bg-[#4A210E] shadow-md">
                <SafeImage
                  src={ASSETS.carpenterPhoto.src}
                  srcSet={ASSETS.carpenterPhoto.srcSet}
                  sizes="(max-width: 768px) 94vw, 560px"
                  alt="Marceneiro brasileiro em oficina apresentando o material de marcenaria felina"
                  width={ASSETS.carpenterPhoto.width}
                  height={ASSETS.carpenterPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>

              {/* Direita no desktop */}
              <div className="space-y-6">
                {WHAT_YOU_FIND.map((topic) => (
                  <div
                    key={topic.title}
                    className="border-b border-[#C47A2C]/35 pb-5 last:border-b-0 last:pb-0"
                  >
                    <h3 className="font-display text-lg font-bold leading-snug text-[#F5D9AC] sm:text-xl">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base">
                      {topic.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. SEÇÃO DE TRANSFORMAÇÃO */}
        <section className="bg-[#FFF3E2] px-4 py-12 text-[#241A14] sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#4A210E] sm:text-3xl md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              PARE DE PERDER TEMPO TENTANDO CRIAR PROJETOS DO ZERO
            </h2>

            <div className="mt-6 space-y-4 text-left text-[15px] leading-relaxed text-[#241A14] sm:text-center sm:text-base">
              <p>
                Encontrar projetos de marcenaria felina na internet nem sempre é fácil. Muitas
                referências não possuem medidas, materiais ou instruções de montagem, gerando perda
                de tempo e desperdício.
              </p>
              <p>
                Com os 50 Projetos Visuais de Marcenaria Felina, você terá referências ilustradas
                e organizadas para facilitar a fabricação, ampliar seu catálogo e explorar novas
                oportunidades de venda, sem precisar criar projetos do zero.
              </p>
            </div>

            <p
              className="font-display mx-auto mt-7 max-w-2xl rounded-xl border border-[#C47A2C]/40 bg-[#F5D9AC] px-5 py-4 text-base font-extrabold leading-snug text-[#4A210E] sm:text-lg"
              style={{ textWrap: 'balance' }}
            >
              MENOS TEMPO PROCURANDO REFERÊNCIAS. MAIS TEMPO CRIANDO NOVOS PRODUTOS.
            </p>

            <div className="mt-7">
              <a
                href="#planos"
                onClick={scrollToPlans}
                className="font-display inline-flex min-h-[52px] w-full max-w-sm items-center justify-center rounded-xl bg-[#B05600] px-7 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A210E]"
              >
                QUERO COMEÇAR A FABRICAR
              </a>
            </div>
          </div>
        </section>

        {/* 6. PARA QUEM É ESTE MATERIAL */}
        <section className="bg-[#783B12] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2
              className="font-display mx-auto max-w-3xl text-center text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              ESTE MATERIAL FOI DESENVOLVIDO PARA QUEM DESEJA:
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {AUDIENCE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="flex items-start gap-4 rounded-xl border border-[#C47A2C] bg-[#4A210E]/60 p-5 sm:p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#C47A2C]/20 text-[#F5D9AC]">
                    <AudienceIcon type={card.icon} className="h-6 w-6" />
                  </div>
                  <p className="text-[15px] leading-relaxed text-white sm:text-base">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. TUDO O QUE VOCÊ VAI RECEBER */}
        <section className="bg-[#4A210E] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              TUDO O QUE VOCÊ VAI RECEBER
            </h2>

            <div className="mt-8 rounded-2xl border border-[#C47A2C]/50 bg-[#FFF3E2] p-6 text-[#241A14] shadow-xl sm:p-8">
              <p className="font-display text-xs font-extrabold uppercase tracking-widest text-[#B05600] sm:text-sm">
                ACESSO IMEDIATO
              </p>

              <h3 className="font-display mt-2 text-xl font-extrabold text-[#4A210E] sm:text-2xl">
                Acesso imediato ao material completo
              </h3>

              <div className="mx-auto mt-5 max-w-[320px] sm:max-w-[360px]">
                <SafeImage
                  src={ASSETS.heroMockup.src}
                  srcSet={ASSETS.heroMockup.srcSet}
                  sizes="(max-width: 640px) 320px, 360px"
                  alt="50 Projetos Visuais de Marcenaria Felina em PDF"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto aspect-square h-auto w-full object-contain"
                />
              </div>

              <p className="font-display mt-4 text-lg font-extrabold text-[#783B12] sm:text-xl">
                50 Projetos Visuais de Marcenaria Felina
              </p>

              <ul className="mt-6 grid gap-2.5 text-left text-sm text-[#241A14] sm:grid-cols-2 sm:gap-x-6 sm:text-[15px]">
                {DELIVERABLES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="font-display mt-7 border-t border-[#C47A2C]/35 pt-5 text-sm font-extrabold tracking-wide text-[#4A210E] sm:text-base">
                TUDO ORGANIZADO EM UM ÚNICO MATERIAL DIGITAL
              </p>
            </div>

            <div className="mt-7">
              <a
                href="#planos"
                onClick={scrollToPlans}
                className="font-display inline-flex min-h-[54px] w-full max-w-md items-center justify-center rounded-xl bg-[#B05600] px-7 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D9AC]"
              >
                QUERO RECEBER MEUS 50 PROJETOS
              </a>
              <p className="mt-3 text-xs font-medium text-[#F5D9AC] sm:text-sm">
                Pagamento único • Sem mensalidades • Acesso imediato.
              </p>
            </div>
          </div>
        </section>

        {/* 8. SEÇÃO DOS SEIS BÔNUS EXCLUSIVOS */}
        <section className="bg-[#783B12] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                BÔNUS EXCLUSIVOS DISPONÍVEIS SOMENTE NO PLANO COMPLETO
              </h2>
              <p className="mt-3 text-base font-medium text-[#F5D9AC] sm:text-lg">
                Além dos 50 projetos, receba seis materiais complementares para ajudar você a
                fabricar, precificar e comercializar seus produtos felinos.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {BONUSES.map((bonus) => (
                <article
                  key={bonus.label}
                  className="flex flex-col justify-between rounded-2xl border border-[#C47A2C]/45 bg-[#FFF3E2] p-6 text-[#241A14] shadow-md"
                >
                  <div>
                    <div className="mx-auto mb-5 w-48 sm:w-56">
                      <SafeImage
                        src={bonus.image}
                        srcSet={bonus.srcSet}
                        sizes="(max-width: 640px) 192px, 224px"
                        alt={`${bonus.label} - ${bonus.name}`}
                        width={224}
                        height={224}
                        loading="lazy"
                        decoding="async"
                        className="mx-auto aspect-square h-auto w-full object-contain"
                      />
                    </div>

                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#B05600]">
                      {bonus.label}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-extrabold leading-snug text-[#4A210E] sm:text-xl">
                      {bonus.name}
                    </h3>

                    <ul className="mt-4 space-y-2 text-sm text-[#241A14]">
                      {bonus.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                          <span className="font-medium">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#C47A2C]/35 pt-4 text-center">
                    <p className="font-display text-sm font-extrabold text-[#4A210E] tabular-nums">
                      Valor: <span className="line-through opacity-80">{bonus.value}</span> -{' '}
                      <span className="text-[#15803D]">GRÁTIS</span>
                    </p>
                    <p className="font-display mt-1 text-xs font-bold uppercase tracking-wide text-[#783B12]">
                      Bônus incluso apenas no plano completo
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. SEÇÃO DE DEPOIMENTOS */}
        <TestimonialsSection />

        {/* 10. SEÇÃO DE PLANOS */}
        <section id="planos" className="bg-[#4A210E] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-xs font-extrabold uppercase tracking-widest text-[#E87908] sm:text-sm">
                ESCOLHA SUA MELHOR OPÇÃO
              </p>
              <h2
                className="font-display mt-2 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                ESCOLHA COMO VOCÊ QUER COMEÇAR NA MARCENARIA FELINA
              </h2>
              <p className="mt-3 text-sm font-medium text-[#F5D9AC] sm:text-base">
                Pagamento único • Acesso vitalício • Compra segura.
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-8 md:grid-cols-2">
              {/* PLANO BÁSICO (primeiro no mobile, esquerda no desktop) */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#C47A2C]/50 bg-white p-6 text-[#241A14] shadow-lg sm:p-8">
                <div>
                  <h3 className="font-display text-center text-2xl font-extrabold text-[#4A210E]">
                    Plano Básico
                  </h3>

                  <div className="mx-auto mt-5 max-w-[240px]">
                    <SafeImage
                      src={ASSETS.secondaryMockup.src}
                      srcSet={ASSETS.secondaryMockup.srcSet}
                      sizes="240px"
                      alt="Mockup do Plano Básico - 50 Projetos Visuais de Marcenaria Felina"
                      width={240}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto aspect-square h-auto w-full object-contain"
                    />
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm text-[#241A14] sm:text-[15px]">
                    {BASIC_PLAN_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-[#5A4A40]">
                      <XCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>Não inclui os seis bônus exclusivos.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#C47A2C]/25 pt-6 text-center">
                  <p className="text-sm font-medium text-[#783B12]">Pagamento único de apenas:</p>
                  <p className="font-display mt-1 text-sm font-bold text-[#5A4A40] tabular-nums">
                    de <span className="line-through">R$ 39,90</span>
                  </p>
                  <p className="font-display mt-0.5 text-4xl font-extrabold text-[#4A210E] tabular-nums">
                    R$ 17,90
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#783B12] tabular-nums">
                    ou 3x de R$6,47 no cartão
                  </p>

                  <button
                    type="button"
                    onMouseEnter={prefetchModal}
                    onFocus={prefetchModal}
                    onTouchStart={prefetchModal}
                    onClick={() => setIsUpgradeOpen(true)}
                    className="font-display mt-5 flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#783B12] px-6 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-[#4A210E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B05600]"
                  >
                    QUERO O PLANO BÁSICO
                  </button>
                </div>
              </div>

              {/* PLANO COMPLETO (segundo no mobile, direita no desktop) */}
              <div className="relative flex flex-col justify-between rounded-2xl border-[3px] border-[#E87908] bg-[#FFF3E2] p-6 text-[#241A14] shadow-2xl sm:p-8">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#B05600] px-4 py-1 text-center">
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
                    MAIS ESCOLHIDO
                  </span>
                </div>

                <div>
                  <p className="font-display mt-2 text-center text-xs font-extrabold uppercase tracking-wider text-[#B05600]">
                    50 PROJETOS + 6 BÔNUS EXCLUSIVOS
                  </p>
                  <h3 className="font-display mt-1 text-center text-2xl font-black text-[#4A210E] sm:text-3xl">
                    Plano Completo
                  </h3>

                  <div className="mx-auto mt-5 max-w-[260px]">
                    <SafeImage
                      src={ASSETS.heroMockup.src}
                      srcSet={ASSETS.heroMockup.srcSet}
                      sizes="260px"
                      alt="Mockup do Plano Completo - 50 Projetos + 6 Bônus Exclusivos"
                      width={260}
                      height={260}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto aspect-square h-auto w-full object-contain"
                    />
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm text-[#241A14] sm:text-[15px]">
                    {COMPLETE_PLAN_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="font-display mt-5 rounded-lg bg-[#F5D9AC] py-2 text-center text-xs font-extrabold uppercase tracking-wider text-[#4A210E]">
                    TODOS OS 6 BÔNUS INCLUSOS
                  </p>
                </div>

                <div className="mt-6 border-t border-[#C47A2C]/35 pt-6 text-center">
                  <p className="text-sm font-medium text-[#783B12]">Pagamento único de apenas:</p>
                  <p className="font-display mt-1 text-sm font-bold text-[#5A4A40] tabular-nums">
                    de <span className="line-through">R$ 39,90</span>
                  </p>
                  <p className="font-display mt-0.5 text-4xl font-black text-[#B05600] tabular-nums sm:text-5xl">
                    R$ 27,90
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#783B12] tabular-nums">
                    ou 3x de R$10,08 no cartão
                  </p>

                  <a
                    href={completeCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackInitiateCheckout('complete')}
                    className="font-display mt-5 flex min-h-[56px] w-full items-center justify-center rounded-xl bg-[#B05600] px-6 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A210E]"
                  >
                    QUERO O PLANO COMPLETO
                  </a>

                  <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#783B12]">
                    <ShieldSmallIcon className="h-4 w-4 text-[#783B12]" />
                    Compra segura • Sem mensalidades.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. GARANTIA */}
        <section className="bg-[#783B12] px-4 py-12 text-center sm:py-16">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto w-36 sm:w-44">
              <SafeImage
                src={ASSETS.guaranteeSeal.src}
                srcSet={ASSETS.guaranteeSeal.srcSet}
                sizes="176px"
                alt="Selo de Garantia de 7 dias"
                width={ASSETS.guaranteeSeal.width}
                height={ASSETS.guaranteeSeal.height}
                loading="lazy"
                decoding="async"
                className="mx-auto aspect-square h-auto w-full object-contain"
              />
            </div>

            <h2 className="font-display mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              GARANTIA DE 7 DIAS
            </h2>
            <p className="font-display mt-2 text-base font-bold text-[#F5D9AC] sm:text-lg">
              EXPERIMENTE O MATERIAL COM TRANQUILIDADE
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/95 sm:text-base">
              <p>
                Você tem 7 dias para conhecer os projetos, consultar o material e verificar se ele
                atende às suas expectativas.
              </p>
              <p>
                Se dentro desse prazo você decidir que o conteúdo não é adequado para você, poderá
                solicitar o reembolso conforme as condições aplicáveis à compra.
              </p>
              <p className="font-medium text-[#F5D9AC]">
                Nosso objetivo é que você tenha tranquilidade para conhecer o material.
              </p>
            </div>
          </div>
        </section>

        {/* 12. COMO FUNCIONA O ACESSO */}
        <section className="bg-[#FFF3E2] px-4 py-12 text-[#241A14] sm:py-16">
          <div className="mx-auto max-w-5xl text-center">
            <h2
              className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#4A210E] sm:text-3xl md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              COMO FUNCIONA O ACESSO?
            </h2>
            <p className="mt-3 text-base font-medium text-[#783B12] sm:text-lg">
              Receba seu material digital de maneira simples e rápida.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="flex flex-col items-center rounded-2xl border border-[#C47A2C]/35 bg-[#F5D9AC]/65 p-6 text-center"
                >
                  <div className="mb-4 w-24 sm:w-28">
                    <SafeImage
                      src={step.image.src}
                      srcSet={step.image.srcSet}
                      sizes="112px"
                      alt={step.title}
                      width={step.image.width}
                      height={step.image.height}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto aspect-square h-auto w-full object-contain"
                    />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#4A210E]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#241A14]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#planos"
                onClick={scrollToPlans}
                className="font-display inline-flex min-h-[52px] w-full max-w-sm items-center justify-center rounded-xl bg-[#B05600] px-7 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A210E]"
              >
                QUERO GARANTIR MEU ACESSO
              </a>
            </div>
          </div>
        </section>

        {/* 13. PERGUNTAS FREQUENTES */}
        <section className="bg-[#4A210E] px-4 pt-12 pb-10 sm:pt-16 sm:pb-12">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
                PERGUNTAS FREQUENTES
              </h2>
              <p className="mt-3 text-base font-medium text-[#F5D9AC]">
                Tire suas principais dúvidas antes de garantir o material.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.question}
                  className="faq-item rounded-xl bg-white text-[#241A14] shadow-sm"
                >
                  <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold leading-snug text-[#4A210E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B05600] sm:text-base">
                    <span>{item.question}</span>
                    <ChevronDownIcon className="faq-chevron h-5 w-5 shrink-0 text-[#B05600] transition-transform duration-150" />
                  </summary>
                  <div className="border-t border-[#C47A2C]/20 px-5 py-4 text-sm leading-relaxed text-[#241A14] sm:text-[15px]">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 14. CTA FINAL */}
        <section className="bg-[#4A210E] px-4 pb-14 pt-6 text-center sm:pb-20 sm:pt-8">
          <div className="mx-auto max-w-3xl border-t border-[#C47A2C]/35 pt-10">
            <h2
              className="font-display text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              TENHA 50 PROJETOS VISUAIS AO SEU ALCANCE E COMECE A TRANSFORMAR MADEIRA EM NOVAS
              POSSIBILIDADES!
            </h2>

            <div className="mt-6">
              <a
                href="#planos"
                onClick={scrollToPlans}
                className="font-display inline-flex min-h-[56px] w-full max-w-md items-center justify-center rounded-xl bg-[#B05600] px-7 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D9AC]"
              >
                SIM, QUERO MEUS PROJETOS DE MARCENARIA FELINA
              </a>
            </div>

            <p className="mt-4 text-xs font-medium text-[#F5D9AC] sm:text-sm">
              Pagamento seguro • Acesso imediato • Produto digital.
            </p>
          </div>
        </section>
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
