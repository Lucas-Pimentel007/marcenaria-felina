import React, { useEffect, useRef } from 'react';
import { ASSETS, UPGRADE_BENEFITS } from '../data/salesContent';
import {
  buildCheckoutUrl,
  ensureTrackingPixelLoaded,
  handleCheckoutClick,
} from '../utils/tracking';
import { CheckIcon, CloseIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface UpgradeModalProps {
  onClose: () => void;
}

export default function UpgradeModal({ onClose }: UpgradeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    ensureTrackingPixelLoaded();
    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  const upgradeUrl = buildCheckoutUrl('upgrade');
  const basicUrl = buildCheckoutUrl('basic');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241A14]/80 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#E87908] bg-[#FFF3E2] p-5 text-[#241A14] shadow-2xl sm:p-7"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar oferta de upgrade"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-[#4A210E] transition-colors hover:bg-[#F5D9AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B05600]"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="pr-8 text-center">
          <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#B05600] sm:text-sm">
            OFERTA ESPECIAL DE UPGRADE
          </p>
          <h3
            id="upgrade-modal-title"
            className="font-display mt-2 text-xl font-black leading-tight text-[#4A210E] sm:text-2xl"
            style={{ textWrap: 'balance' }}
          >
            ESPERE! POR APENAS R$ 5 A MAIS, LEVE O KIT COMPLETO COM OS 6 BÔNUS!
          </h3>
        </div>

        <p className="mt-3 text-center text-sm leading-relaxed text-[#241A14]">
          Você está prestes a garantir seus 50 Projetos Visuais de Marcenaria Felina. Mas antes de
          finalizar, aproveite esta condição especial para receber também todos os seis bônus
          exclusivos por apenas R$ 5 a mais.
        </p>

        <div className="mx-auto mt-4 max-w-[260px]">
          <SafeImage
            src={ASSETS.heroMockup.src}
            srcSet={ASSETS.heroMockup.srcSet}
            sizes="260px"
            alt="Kit Completo 50 Projetos Visuais de Marcenaria Felina com os 6 bônus"
            width={260}
            height={260}
            loading="eager"
            decoding="async"
            className="mx-auto aspect-square h-auto w-full object-contain"
          />
        </div>

        <ul className="mt-4 space-y-2 rounded-xl border border-[#C47A2C]/35 bg-white p-4 text-sm text-[#241A14]">
          {UPGRADE_BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="font-medium">{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl bg-[#F5D9AC] px-4 py-3.5 text-center">
          <p className="text-xs font-medium text-[#4A210E] sm:text-sm">
            Preço normal do Plano Completo: <span className="font-bold tabular-nums">R$ 27,90</span>.
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#783B12]">
            Condição especial:
          </p>
          <p className="font-display mt-0.5 text-3xl font-black text-[#B05600] tabular-nums sm:text-4xl">
            R$ 22,90
          </p>
          <p className="text-xs font-medium text-[#241A14]">Pagamento único.</p>
          <p className="font-display mt-1 text-xs font-extrabold uppercase tracking-wide text-[#4A210E]">
            ECONOMIZE R$ 5 EM RELAÇÃO AO PLANO COMPLETO
          </p>
        </div>

        <div className="mt-5 flex flex-col items-center gap-3">
          <a
            href={upgradeUrl}
            target="_blank"
            rel="noopener"
            onClick={handleCheckoutClick}
            className="font-display flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#B05600] px-5 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-[#964900] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A210E] sm:text-base"
          >
            SIM! QUERO OS 6 BÔNUS POR APENAS R$ 5 A MAIS
          </a>

          <a
            href={basicUrl}
            target="_blank"
            rel="noopener"
            onClick={handleCheckoutClick}
            className="inline-flex min-h-[44px] items-center justify-center px-2 py-2 text-center text-xs font-medium text-[#783B12] underline underline-offset-4 transition-colors hover:text-[#4A210E] sm:text-sm"
          >
            Não, obrigado. Quero continuar apenas com os 50 projetos por R$ 17,90.
          </a>
        </div>
      </div>
    </div>
  );
}
