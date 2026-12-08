import React, { useRef, useState } from 'react';
import { TESTIMONIALS } from '../data/salesContent';
import { StarIcon } from './Icons';
import { SafeImage } from './SafeImage';

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? el.clientWidth;
    if (cardWidth <= 0) return;
    const index = Math.round(el.scrollLeft / (cardWidth + 16));
    const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, index));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const scrollToCard = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft - 16, behavior: 'smooth' });
      setActiveIndex(index);
    }
  };

  return (
    <section className="bg-[#FFF3E2] py-12 text-[#241A14] sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#4A210E] sm:text-3xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            VEJA O QUE ESTÃO DIZENDO SOBRE O MATERIAL
          </h2>
          <p className="mt-3 text-base font-medium text-[#783B12] sm:text-lg">
            A experiência de quem utiliza os projetos no dia a dia da marcenaria.
          </p>
        </div>

        {/* Mobile: horizontal snap carousel; Desktop: 3 columns side by side */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="flex w-[86%] shrink-0 snap-center flex-col justify-between rounded-xl border border-[#C47A2C]/35 bg-white p-6 shadow-sm md:w-auto"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <SafeImage
                    src={item.photo}
                    alt={`Foto de ${item.name}`}
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-full border-2 border-[#C47A2C] object-cover"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-[#241A14]">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium text-[#783B12]">
                      {item.location}
                    </p>
                  </div>
                </div>

                <div
                  role="img"
                  aria-label="Avaliação de 5 de 5 estrelas"
                  className="mt-3 flex items-center gap-1"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <StarIcon key={starIdx} className="h-4 w-4" />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#241A14] sm:text-[15px]">
                  “{item.quote}”
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile discrete indicators with 44x44px touch targets */}
        <div
          className="mt-2 flex items-center justify-center gap-1 md:hidden"
          role="group"
          aria-label="Indicadores de depoimentos"
        >
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`Ver depoimento ${idx + 1}: ${item.name}`}
              aria-current={activeIndex === idx ? 'true' : undefined}
              className="flex h-11 min-w-[44px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A210E]"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-200 ${
                  activeIndex === idx
                    ? 'w-7 bg-[#B05600]'
                    : 'w-2.5 bg-[#783B12]/45'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
