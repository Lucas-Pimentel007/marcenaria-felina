import React from 'react';
import { ASSETS } from '../data/salesContent';
import { SafeImage } from './SafeImage';

export function ProjectCarousel() {
  return (
    <section
      aria-label="Demonstração dos projetos visuais"
      className="bg-[#3E1B0B] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 text-center">
        <h2
          className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          VEJA COMO OS PROJETOS SÃO EXPLICADOS DE FORMA VISUAL E PASSO A PASSO
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base font-medium text-[#F5D9AC] sm:text-lg">
          Confira por dentro alguns dos projetos que você encontrará no material.
        </p>
      </div>

      <div className="mt-8 w-full overflow-hidden select-none">
        <div
          className="carousel-track"
          style={{ animation: 'marquee-scroll 52s linear infinite' }}
          aria-live="off"
        >
          {[0, 1].map((seqIndex) => (
            <div
              key={seqIndex}
              className="flex shrink-0 items-center"
              aria-hidden={seqIndex === 1 ? 'true' : undefined}
            >
              {ASSETS.carouselSheets.map((sheet, idx) => (
                <div
                  key={`${seqIndex}-${idx}`}
                  className="w-[210px] shrink-0 pr-3 sm:w-[230px]"
                >
                  <div className="overflow-hidden rounded-lg bg-[#2A1207] shadow-md">
                    <SafeImage
                      src={sheet.src}
                      srcSet={sheet.srcSet}
                      sizes="(max-width: 640px) 210px, 230px"
                      alt={
                        seqIndex === 0
                          ? `Ficha visual A4 de projeto de marcenaria felina ${idx + 1}`
                          : ''
                      }
                      width={sheet.width}
                      height={sheet.height}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="block aspect-[210/297] h-auto w-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
