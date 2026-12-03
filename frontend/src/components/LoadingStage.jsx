import { useEffect, useState } from 'react';
import { pickRandomTrivia } from '../data/musicTrivia.js';

const SESSION_TRIVIA_COUNT = 5;

const STAGE_HEADLINES = {
  1: 'Membaca hingga 100 lagu & katalog playlist Spotify...',
  2: 'Menghitung sub-genre spesifik, bahasa & centroid fitur audio...',
  3: 'AI sedang mengurasi lagu Indonesia & Internasional anti-nyasar...',
};

const FINAL_STAGE_SUBSTATUSES = [
  'Menyusun daftar rekomendasi terbaik...',
  'Mencari pratinjau audio 30 detik...',
  'Menyiapkan lirik sinkron...',
  'Finalisasi hasil kurasi playlist...',
];

function CheckmarkBadge() {
  return (
    <span
      aria-hidden="true"
      className="w-4 h-4 rounded-full bg-[#9E472A]/12 border border-[#9E472A]/45 inline-flex items-center justify-center shrink-0 text-[#9E472A]"
    >
      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
        <path
          d="M2.25 6.25L4.75 8.75L9.75 3.5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function getStepStatus(stepNumber, progress) {
  if (stepNumber === 1) {
    return progress <= 33 ? 'active' : 'completed';
  }
  if (stepNumber === 2) {
    if (progress < 34) return 'pending';
    if (progress <= 75) return 'active';
    return 'completed';
  }
  return progress < 76 ? 'pending' : 'active';
}

export function LoadingStage({ onCancel }) {
  const [sessionTrivia] = useState(() => pickRandomTrivia(SESSION_TRIVIA_COUNT));
  const [progress, setProgress] = useState(6);
  const [subStatusIndex, setSubStatusIndex] = useState(0);
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [isTurntablePaused, setIsTurntablePaused] = useState(false);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        const step = prev < 34 ? 3 : prev < 76 ? 2 : 1;
        return Math.min(95, prev + step);
      });
    }, 280);

    return () => {
      clearInterval(progressTimer);
    };
  }, []);

  const isFinalizingWait = progress >= 90;

  useEffect(() => {
    if (!isFinalizingWait) return undefined;

    const subStatusTimer = setInterval(() => {
      setSubStatusIndex((prev) => (prev + 1) % FINAL_STAGE_SUBSTATUSES.length);
    }, 2600);

    return () => clearInterval(subStatusTimer);
  }, [isFinalizingWait]);

  const activeStageNumber = progress <= 33 ? 1 : progress <= 75 ? 2 : 3;
  const activeHeadline = STAGE_HEADLINES[activeStageNumber];

  const steps = [
    { number: 1, code: '01', label: 'Ambil Lagu' },
    { number: 2, code: '02', label: 'Analisis Audio' },
    { number: 3, code: '03', label: 'Kurasi Hasil' },
  ];

  function handleNextTrivia() {
    setTriviaIndex((prev) => (prev + 1) % sessionTrivia.length);
  }

  return (
    <div className="relative z-10 min-h-dvh text-[#181818] flex flex-col">
      <header className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex items-center justify-between gap-4 border-b border-[#181818]/10">
        <span className="font-sans font-bold text-lg tracking-[-0.02em] text-[#181818]">
          SoundSense
        </span>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] px-3 font-sans text-sm text-[#181818] underline underline-offset-4 hover:text-[#9E472A] transition-colors"
        >
          Batalkan
        </button>
      </header>

      <main className="flex-1 w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-[270px] sm:w-[320px] aspect-square bg-white/80 backdrop-blur-sm border border-[#181818]/12 p-5 sm:p-6 shadow-[0_18px_40px_rgba(24,24,24,0.10)] flex items-center justify-center">
            <div
              className={`relative w-[86%] aspect-square rounded-full turntable-vinyl-disc flex items-center justify-center transition-transform duration-500 ${
                isTurntablePaused ? 'vinyl-spin-paused' : 'vinyl-spin-active'
              }`}
            >
              <div className="vinyl-sheen absolute inset-0 rounded-full pointer-events-none" />
              <span className="relative z-10 font-mono text-[9px] tracking-[0.04em] text-[#181818] translate-y-5 select-none">
                33 1/3 RPM
              </span>
            </div>

            <svg
              viewBox="0 0 120 180"
              aria-hidden="true"
              className={`absolute top-3 right-3 w-[86px] sm:w-[100px] h-auto pointer-events-none transition-transform duration-500 origin-[88px_24px] ${
                isTurntablePaused ? '-rotate-12' : 'rotate-0'
              }`}
            >
              <circle cx="88" cy="24" r="14" fill="#EFE9E5" stroke="#181818" strokeWidth="2.5" />
              <circle cx="88" cy="24" r="4.5" fill="#9E472A" />
              <path
                d="M88 24 L74 114 L52 146"
                fill="none"
                stroke="#181818"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="41"
                y="141"
                width="16"
                height="24"
                rx="2"
                transform="rotate(34 49 153)"
                fill="#181818"
              />
              <circle cx="43" cy="161" r="2.2" fill="#9E472A" />
            </svg>
          </div>

          <button
            type="button"
            onClick={() => setIsTurntablePaused((prev) => !prev)}
            className="mt-4 min-h-[44px] px-4 text-xs font-medium text-[#6E6A66] hover:text-[#181818] underline underline-offset-4 transition-colors"
          >
            {isTurntablePaused ? 'Putar piringan kembali' : 'Jeda animasi piringan'}
          </button>
        </div>

        <div className="lg:col-span-7 space-y-7 min-w-0">
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-xs font-medium text-[#5E5A56]">
                Memproses hingga <span className="font-mono tabular-nums">100</span> lagu dari playlist
              </p>
              <span className="font-mono text-sm font-medium text-[#181818] tabular-nums">
                {progress}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres analisis playlist"
              className="w-full h-2 bg-[#EFE9E5] border border-[#181818]/12 overflow-hidden"
            >
              <div
                className="h-full bg-[#181818] transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="space-y-1.5 min-h-[4.25rem]">
              <p
                key={activeStageNumber}
                role="status"
                aria-live="polite"
                className="stage-enter font-sans font-semibold text-xl sm:text-2xl leading-snug tracking-[-0.02em] text-[#181818]"
              >
                {activeHeadline}
              </p>

              {isFinalizingWait && (
                <p
                  key={subStatusIndex}
                  role="status"
                  aria-live="polite"
                  className="stage-enter text-xs sm:text-sm font-medium text-[#9E472A] flex items-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 rounded-full bg-[#9E472A]"
                  />
                  <span>{FINAL_STAGE_SUBSTATUSES[subStatusIndex]}</span>
                </p>
              )}
            </div>
          </div>

          <ol
            aria-label="Tahapan pemrosesan playlist"
            className="relative grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4"
          >
            {steps.map((step, idx) => {
              const status = getStepStatus(step.number, progress);
              const isStepThreePulsing = step.number === 3 && isFinalizingWait;
              const connectorCompleted =
                (idx === 0 && progress > 33) || (idx === 1 && progress > 75);

              let cardClasses =
                'bg-[#F6F3F0]/80 border-[#181818]/12 text-[#6E6A66]';
              if (status === 'active') {
                cardClasses =
                  'bg-white/95 backdrop-blur-sm border-[#181818] text-[#181818] shadow-[0_6px_18px_rgba(24,24,24,0.06)]';
              } else if (status === 'completed') {
                cardClasses =
                  'bg-[#EFE9E5]/90 backdrop-blur-sm border-[#181818]/25 text-[#181818]';
              }

              return (
                <li
                  key={step.code}
                  aria-current={status === 'active' ? 'step' : undefined}
                  className="relative flex items-center"
                >
                  <div
                    className={`w-full min-h-[46px] px-3.5 py-2.5 border flex items-center justify-between gap-2 transition-all duration-300 ${cardClasses} ${
                      isStepThreePulsing ? 'step-curation-pulse' : ''
                    }`}
                  >
                    <div className="flex items-baseline min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          status === 'pending'
                            ? 'text-[#6E6A66]'
                            : status === 'active'
                              ? 'font-semibold text-[#9E472A]'
                              : 'font-medium text-[#5E5A56]'
                        }`}
                      >
                        {step.code}
                      </span>
                      <span aria-hidden="true" className="text-xs text-[#6E6A66] whitespace-pre">
                        {' · '}
                      </span>
                      <span
                        className={`text-xs sm:text-[13px] truncate ${
                          status === 'active'
                            ? 'font-semibold text-[#181818]'
                            : status === 'completed'
                              ? 'font-medium text-[#181818]'
                              : 'font-normal text-[#6E6A66]'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>

                    {status === 'completed' ? (
                      <CheckmarkBadge />
                    ) : status === 'active' ? (
                      <span
                        aria-label="Tahap sedang berjalan"
                        className="w-2 h-2 rounded-full bg-[#9E472A] shrink-0"
                      />
                    ) : (
                      <span
                        aria-label="Menunggu"
                        className="w-1.5 h-1.5 rounded-full bg-[#181818]/18 shrink-0"
                      />
                    )}
                  </div>

                  {idx < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-px transition-colors duration-300 ${
                        connectorCompleted ? 'bg-[#9E472A]/70' : 'bg-[#181818]/18'
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          <button
            type="button"
            onClick={handleNextTrivia}
            className="w-full text-left bg-white/80 backdrop-blur-sm border border-[#8A837C]/60 hover:border-[#181818] p-5 sm:p-6 space-y-2.5 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#9E472A]">
                CATATAN KURATOR
              </span>
              <span className="text-[11px] text-[#5E5A56]">
                Fakta <span className="font-mono tabular-nums">{triviaIndex + 1}/{sessionTrivia.length}</span> · Klik untuk fakta berikutnya
              </span>
            </div>
            <p
              key={triviaIndex}
              className="stage-enter text-sm leading-[1.68] text-[#181818] min-h-[2.85rem]"
            >
              {sessionTrivia[triviaIndex]}
            </p>
          </button>
        </div>
      </main>
    </div>
  );
}
