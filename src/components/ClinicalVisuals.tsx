import React, { useState } from 'react';

export function DentalSpaceMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="9"
        className="fill-teal-700 dark:fill-teal-500"
      />
      <path
        d="M12.2 11.5C10.3 11.5 9 13.1 9 15.2C9 18.2 10.6 22.8 12.1 25.1C12.7 26 13.8 25.8 14.1 24.7L15.4 20.5C15.7 19.6 16.6 19.1 18 19.1C19.4 19.1 20.3 19.6 20.6 20.5L21.9 24.7C22.2 25.8 23.3 26 23.9 25.1C25.4 22.8 27 18.2 27 15.2C27 13.1 25.7 11.5 23.8 11.5C21.8 11.5 20.2 12.5 18 12.5C15.8 12.5 14.2 11.5 12.2 11.5Z"
        className="fill-white dark:fill-slate-950"
      />
      <path
        d="M14.2 14.5C15.4 15.2 20.6 15.2 21.8 14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-teal-700 dark:text-teal-500"
      />
    </svg>
  );
}

export function ResilientClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-slate-50 to-teal-100/60 dark:from-slate-800 dark:via-slate-900 dark:to-teal-950/50 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <DentalSpaceMark className="w-10 h-10 mb-3 opacity-90" />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}

export function TreatmentDiagram({
  type,
}: {
  type: 'scaling' | 'rct' | 'wisdom';
}) {
  if (type === 'scaling') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-50/90 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/40 p-6">
        <svg viewBox="0 0 280 180" className="w-full max-w-[240px] h-auto" aria-hidden="true">
          <rect x="16" y="16" width="248" height="148" rx="16" className="fill-white/80 stroke-teal-200 dark:fill-slate-800/80 dark:stroke-teal-800/60" strokeWidth="1.5" />
          {/* Clean enamel contour */}
          <path
            d="M104 52C91 52 82 62 82 76C82 97 93 128 103 142C107 148 114 146 116 139L124 113C126 107 132 104 140 104C148 104 154 107 156 113L164 139C166 146 173 148 177 142C187 128 198 97 198 76C198 62 189 52 176 52C163 52 153 58 140 58C127 58 117 52 104 52Z"
            className="fill-teal-50 stroke-teal-700 dark:fill-teal-950/60 dark:stroke-teal-400"
            strokeWidth="2.5"
          />
          {/* Ultrasonic wave arcs */}
          <path d="M52 72C59 64 59 88 52 80" className="stroke-teal-500 dark:stroke-teal-400" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M62 66C72 56 72 96 62 86" className="stroke-teal-400 dark:stroke-teal-300" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <line x1="205" y1="42" x2="178" y2="68" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="174" cy="72" r="4.5" className="fill-teal-600 dark:fill-teal-400" />
          {/* Shine glints */}
          <path d="M126 70V82M120 76H132" className="stroke-teal-600 dark:stroke-teal-300" strokeWidth="2" strokeLinecap="round" />
          <text x="140" y="156" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium">
            Piezo Ultrasonic Hygiene
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'rct') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-teal-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/30 p-6">
        <svg viewBox="0 0 280 180" className="w-full max-w-[240px] h-auto" aria-hidden="true">
          <rect x="16" y="16" width="248" height="148" rx="16" className="fill-white/80 stroke-slate-200 dark:fill-slate-800/80 dark:stroke-slate-700" strokeWidth="1.5" />
          <path
            d="M108 46C96 46 88 56 88 69C88 89 98 122 108 139C112 145 118 143 120 136L129 107C131 101 135 98 140 98C145 98 149 101 151 107L160 136C162 143 168 145 172 139C182 122 192 89 192 69C192 56 184 46 172 46C160 46 151 52 140 52C129 52 120 46 108 46Z"
            className="fill-slate-50 stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="2.5"
          />
          {/* Sealed root canal paths */}
          <path d="M126 62C123 82 117 110 112 133" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M154 62C157 82 163 110 168 133" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <rect x="122" y="54" width="36" height="14" rx="5" className="fill-teal-600/20 stroke-teal-700 dark:fill-teal-400/20 dark:stroke-teal-400" strokeWidth="1.5" />
          <circle cx="112" cy="133" r="3" className="fill-teal-600 dark:fill-teal-400" />
          <circle cx="168" cy="133" r="3" className="fill-teal-600 dark:fill-teal-400" />
          <text x="140" y="156" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium">
            Rotary Apex-Guided Seal
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/30 p-6">
      <svg viewBox="0 0 280 180" className="w-full max-w-[240px] h-auto" aria-hidden="true">
        <rect x="16" y="16" width="248" height="148" rx="16" className="fill-white/80 stroke-teal-200 dark:fill-slate-800/80 dark:stroke-slate-700" strokeWidth="1.5" />
        {/* Arch alignment & gentle care */}
        <path
          d="M66 112C76 74 104 54 140 54C176 54 204 74 214 112"
          className="stroke-teal-200 dark:stroke-teal-800"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        {[78, 98, 120, 140, 160, 182, 202].map((x, i) => {
          const yOffset = Math.abs(i - 3) * 8;
          return (
            <rect
              key={x}
              x={x - 7}
              y={54 + yOffset}
              width="14"
              height="18"
              rx="5"
              className={
                i === 0 || i === 6
                  ? 'fill-teal-600/20 stroke-teal-700 dark:fill-teal-400/25 dark:stroke-teal-400'
                  : 'fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-300'
              }
              strokeWidth="1.8"
            />
          );
        })}
        <text x="140" y="148" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium">
          Atraumatic Surgery & Kids Care
        </text>
      </svg>
    </div>
  );
}
