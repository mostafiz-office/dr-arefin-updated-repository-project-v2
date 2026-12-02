import type { ReactNode } from "react";
import type { TreatmentProcessVariant } from "./TreatmentProcessSticky";

interface MedallionProps {
  uid: string;
  accent?: string;
  children: ReactNode;
}

/**
 * Glossy 3D circular medallion frame that floats over the dark-emerald fluted
 * glass backdrop inside stacked cards. Every instance uses a unique `uid` so
 * SVG `<defs>` gradients never collide when multiple cards mount together.
 */
const Medallion = ({ uid, accent = "#14bb3e", children }: MedallionProps) => (
  <svg
    viewBox="0 0 140 140"
    className="tp-glass-emblem"
    role="img"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id={`tp-halo-${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
        <stop offset="65%" stopColor={accent} stopOpacity="0.12" />
        <stop offset="100%" stopColor={accent} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`tp-bezel-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="48%" stopColor="#dcfce7" />
        <stop offset="100%" stopColor="#86efac" />
      </linearGradient>
      <linearGradient id={`tp-face-${uid}`} x1="20%" y1="12%" x2="80%" y2="88%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="65%" stopColor="#ecfdf3" />
        <stop offset="100%" stopColor="#d1fae5" />
      </linearGradient>
      <linearGradient id={`tp-inner-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#065f46" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id={`tp-metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="55%" stopColor="#0f172a" />
        <stop offset="100%" stopColor="#064e3b" />
      </linearGradient>
      <linearGradient id={`tp-emerald-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22c55e" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <filter id={`tp-drop-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#01120b" floodOpacity="0.58" />
      </filter>
    </defs>

    {/* Soft emerald ambient halo behind medallion */}
    <circle cx="70" cy="70" r="68" fill={`url(#tp-halo-${uid})`} />

    <g filter={`url(#tp-drop-${uid})`}>
      {/* Outer 3D white/mint frosted bezel */}
      <circle cx="70" cy="70" r="56" fill={`url(#tp-bezel-${uid})`} />
      {/* Inner recessed ring */}
      <circle cx="70" cy="70" r="46" fill={`url(#tp-face-${uid})`} stroke={`url(#tp-inner-rim-${uid})`} strokeWidth="1.5" />
    </g>

    {/* Subtle architectural tick ring */}
    <g stroke="#065f46" strokeOpacity="0.26" strokeWidth="1.4" strokeLinecap="round">
      <line x1="70" y1="18" x2="70" y2="21.5" />
      <line x1="70" y1="118.5" x2="70" y2="122" />
      <line x1="18" y1="70" x2="21.5" y2="70" />
      <line x1="118.5" y1="70" x2="122" y2="70" />
      <line x1="33.2" y1="33.2" x2="35.7" y2="35.7" />
      <line x1="104.3" y1="104.3" x2="106.8" y2="106.8" />
      <line x1="106.8" y1="33.2" x2="104.3" y2="35.7" />
      <line x1="35.7" y1="104.3" x2="33.2" y2="106.8" />
    </g>

    {/* Bespoke multi-layered emblem artwork */}
    {children}

    {/* Top glass specular highlight crescent */}
    <path
      d="M36 42C46 27 65 21 86 24"
      fill="none"
      stroke="#ffffff"
      strokeOpacity="0.65"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const renderTreatmentProcessEmblem = (
  variant: TreatmentProcessVariant,
  stepIndex: number,
): JSX.Element => {
  const key = `${variant}-${stepIndex}`;

  switch (key) {
    /* ════════════ MENTORSHIP ════════════ */
    case "mentorship-0":
      /* Phase 1: Foundations & Orientation — Open Surgical Atlas + Liver Diagram & Compass */
      return (
        <Medallion uid="m0" accent="#14bb3e">
          {/* Open book spreads */}
          <path d="M38 52c8-3 22-2 32 4 10-6 24-7 32-4v36c-8-3-22-2-32 4-10-6-24-7-32-4V52z" fill="#ffffff" stroke={`url(#tp-metal-m0)`} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="70" y1="56" x2="70" y2="92" stroke="#065f46" strokeWidth="2" />
          {/* Left page: miniature HPB liver anatomy & text lines */}
          <path d="M44 63c3-3 10-3 14 0 2 1.5 1 6-2 7-4 1-9-1-12-4-.8-.8-.8-2.2 0-3z" fill={`url(#tp-emerald-m0)`} />
          <line x1="44" y1="77" x2="62" y2="77" stroke="#065f46" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="83" x2="58" y2="83" stroke="#065f46" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
          {/* Right page: grid notes */}
          <rect x="77" y="61" width="18" height="12" rx="2" fill="#dcfce7" stroke="#059669" strokeWidth="1.4" />
          <path d="M80 69l4-4 3 3 5-5" fill="none" stroke="#047857" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="77" y1="79" x2="95" y2="79" stroke="#065f46" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
          <line x1="77" y1="84" x2="90" y2="84" stroke="#065f46" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
          {/* Top foundation badge dot */}
          <circle cx="70" cy="43" r="5" fill={`url(#tp-emerald-m0)`} stroke="#ffffff" strokeWidth="1.6" />
        </Medallion>
      );

    case "mentorship-1":
      /* Phase 2: Observership & Assist — Surgical Theatre Lamp + Laparoscopy Monitor & Forceps */
      return (
        <Medallion uid="m1" accent="#10b981">
          {/* Overhead OT light dome */}
          <path d="M52 43c0-5 8-9 18-9s18 4 18 9H52z" fill={`url(#tp-metal-m1)`} />
          <path d="M58 43l-6 14h36l-6-14" fill="#22c55e" fillOpacity="0.18" />
          {/* Live OT monitor card */}
          <rect x="43" y="53" width="54" height="36" rx="6" fill="#0f172a" stroke="#059669" strokeWidth="2.2" />
          {/* Monitor scan wave & anatomical circle */}
          <circle cx="62" cy="70" r="9" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
          <path d="M58 70l3 3 6-6" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 74h4l2.5-6 3 10 2.5-4h4" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Monitor stand */}
          <path d="M62 89h16M70 89v8M58 97h24" stroke={`url(#tp-metal-m1)`} strokeWidth="2.4" strokeLinecap="round" />
        </Medallion>
      );

    case "mentorship-2":
      /* Phase 3: Hands-On Operating — Precision Scalpel & Laparoscopic Forceps + Reticle */
      return (
        <Medallion uid="m2" accent="#14bb3e">
          {/* Emerald surgical target reticle */}
          <circle cx="70" cy="70" r="24" fill="#22c55e" fillOpacity="0.12" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="70" cy="70" r="11" fill="none" stroke="#16a34a" strokeWidth="1.5" />
          {/* Forceps diagonal top-left to bottom-right */}
          <path d="M44 44l52 52" stroke={`url(#tp-metal-m2)`} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="43" cy="43" r="4.5" fill="none" stroke={`url(#tp-metal-m2)`} strokeWidth="2.2" />
          {/* Precision Scalpel top-right to bottom-left */}
          <path d="M45 95l30-30 7 7-30 30c-3 1-6-2-7-7z" fill={`url(#tp-emerald-m2)`} stroke="#064e3b" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M75 65l16-16c3-3 7 1 4 4L79 69" fill="#ffffff" stroke={`url(#tp-metal-m2)`} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="70" cy="70" r="3" fill="#ffffff" stroke="#065f46" strokeWidth="1.6" />
        </Medallion>
      );

    case "mentorship-3":
      /* Phase 4: Independence & Certification — Multi-layered Shield + Verified Check + Ribbon Seal */
      return (
        <Medallion uid="m3" accent="#22c55e">
          {/* Ribbon tails behind shield */}
          <path d="M56 89l-5 15 9-5 5 5 3-13" fill="#059669" />
          <path d="M84 89l5 15-9-5-5 5-3-13" fill="#047857" />
          {/* 3D Layered Shield */}
          <path d="M70 36l25 9v21c0 17.5-10.6 29-25 34-14.4-5-25-16.5-25-34V45l25-9z" fill={`url(#tp-emerald-m3)`} stroke="#064e3b" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M70 42l19 6.8v16.5c0 13.5-8 22.8-19 26.9-11-4.1-19-13.4-19-26.9V48.8L70 42z" fill="#ecfdf5" />
          {/* Bold emerald verified check */}
          <path d="M58 67.5l8 8 16-16" fill="none" stroke="#047857" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Top star crest */}
          <circle cx="70" cy="36" r="4.5" fill="#ffffff" stroke="#047857" strokeWidth="1.8" />
        </Medallion>
      );

    /* ════════════ LIVER SURGERY ════════════ */
    case "liver-0":
      /* Consultation & Diagnosis — Stethoscope + CT Scan Target */
      return (
        <Medallion uid="l0" accent="#14bb3e">
          <path d="M51 42v17a14 14 0 0028 0V42" fill="none" stroke={`url(#tp-metal-l0)`} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M65 73v11a11 11 0 0022 0v-6" fill="none" stroke={`url(#tp-metal-l0)`} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="51" cy="41" r="3.5" fill={`url(#tp-emerald-l0)`} />
          <circle cx="79" cy="41" r="3.5" fill={`url(#tp-emerald-l0)`} />
          <circle cx="87" cy="72" r="9.5" fill={`url(#tp-emerald-l0)`} stroke="#064e3b" strokeWidth="2" />
          <circle cx="87" cy="72" r="4" fill="#ffffff" />
          <path d="M41 82h14l2-4 3 8 2-4h6" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </Medallion>
      );

    case "liver-1":
      /* Treatment Planning — Segmented Liver Couinaud Blueprint Clipboard */
      return (
        <Medallion uid="l1" accent="#10b981">
          <rect x="46" y="42" width="42" height="56" rx="6" fill="#ffffff" stroke={`url(#tp-metal-l1)`} strokeWidth="2.2" />
          <rect x="57" y="37" width="20" height="8" rx="3" fill={`url(#tp-emerald-l1)`} />
          {/* Mini segmented liver blueprint */}
          <path d="M54 57c3-4 15-4 22 0 3 2 2 8-3 10-7 2-15-1-19-5-1-1.5-1-3.5 0-5z" fill="#bbf7d0" stroke="#047857" strokeWidth="1.6" />
          <line x1="65" y1="53" x2="65" y2="68" stroke="#047857" strokeWidth="1.3" strokeDasharray="2 2" />
          <path d="M53 77l3 3 6-6" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="66" y1="77" x2="81" y2="77" stroke="#065f46" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M53 87l3 3 6-6" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="66" y1="87" x2="78" y2="87" stroke="#065f46" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
          {/* Planning badge */}
          <circle cx="90" cy="86" r="10" fill={`url(#tp-emerald-l1)`} stroke="#ffffff" strokeWidth="2" />
          <path d="M86 86l3 3 5-5" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Medallion>
      );

    case "liver-2":
      /* Surgical Procedure — Anatomical Liver Silhouette + Resection Line & Scalpel */
      return (
        <Medallion uid="l2" accent="#14bb3e">
          <path d="M40 60c0-8 7-13 15-13h29c9 0 16 7 16 15.5 0 11.5-9.5 21-22 21H59c-10.5 0-19-8.5-19-19V60z" fill={`url(#tp-emerald-l2)`} stroke="#064e3b" strokeWidth="2.2" />
          {/* Lobular fissure & dotted resection plane */}
          <line x1="68" y1="47" x2="68" y2="83.5" stroke="#ffffff" strokeWidth="2.2" strokeDasharray="3.5 3" strokeLinecap="round" />
          {/* Scalpel */}
          <path d="M77 44l14-8c2-1 4 1 3 3l-9 11-8-6z" fill="#ffffff" stroke={`url(#tp-metal-l2)`} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="56" cy="64" r="5" fill="#ffffff" fillOpacity="0.28" stroke="#ffffff" strokeWidth="1.5" />
        </Medallion>
      );

    case "liver-3":
      /* Recovery & Follow-Up — Medical Shield with Dual ECG Pulse */
      return (
        <Medallion uid="l3" accent="#22c55e">
          <path d="M70 38l24 9v19c0 16.5-10 27-24 32-14-5-24-15.5-24-32V47l24-9z" fill={`url(#tp-emerald-l3)`} stroke="#064e3b" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M51 67h9l4-10 6 20 5-14 3 4h11" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70" cy="48" r="3" fill="#bbf7d0" />
        </Medallion>
      );

    /* ════════════ GALLBLADDER SURGERY ════════════ */
    case "gallbladder-0":
      /* Consultation & Diagnosis — Ultrasound Probe + Sonar Waves */
      return (
        <Medallion uid="g0" accent="#14bb3e">
          <rect x="61" y="38" width="18" height="22" rx="5" fill={`url(#tp-metal-g0)`} />
          <path d="M64 60h12l4 8H60l4-8z" fill={`url(#tp-emerald-g0)`} stroke="#064e3b" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Sonar arcs */}
          <path d="M56 76c8 6 20 6 28 0" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M49 85c12 9 30 9 42 0" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M43 94c16 10 38 10 54 0" fill="none" stroke="#22c55e" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
        </Medallion>
      );

    case "gallbladder-1":
      /* Treatment Planning — Critical View of Safety Card + Pear Diagram */
      return (
        <Medallion uid="g1" accent="#10b981">
          <rect x="44" y="42" width="52" height="54" rx="8" fill="#ffffff" stroke={`url(#tp-metal-g1)`} strokeWidth="2.2" />
          <path d="M70 50c-6 0-11 5.5-11 13.5S63.5 79 70 79s11-7.5 11-15.5S76 50 70 50z" fill="#bbf7d0" stroke="#047857" strokeWidth="2" />
          <path d="M70 50v-5M66 47h8" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
          <circle cx="67" cy="67" r="2.2" fill="#047857" />
          <circle cx="73" cy="71" r="1.8" fill="#047857" />
          <line x1="54" y1="87" x2="86" y2="87" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
        </Medallion>
      );

    case "gallbladder-2":
      /* Laparoscopic Cholecystectomy — Keyhole Optical Scope + Gallbladder & Titanium Clips */
      return (
        <Medallion uid="g2" accent="#14bb3e">
          {/* Gallbladder */}
          <path d="M62 52c-8 0-13 6.5-13 16s5.5 19 13 19 13-9.5 13-19-5-16-13-16z" fill={`url(#tp-emerald-g2)`} stroke="#064e3b" strokeWidth="2" />
          {/* Cystic duct & clips */}
          <path d="M62 52V40" stroke="#064e3b" strokeWidth="3" strokeLinecap="round" />
          <rect x="56" y="43" width="12" height="3" rx="1.2" fill="#ffffff" stroke="#064e3b" strokeWidth="1.2" />
          {/* Keyhole laparoscope shaft entering from upper right */}
          <line x1="96" y1="42" x2="73" y2="66" stroke={`url(#tp-metal-g2)`} strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="73" cy="66" r="4" fill="#bbf7d0" stroke="#047857" strokeWidth="1.5" />
          <circle cx="60" cy="70" r="3" fill="#ffffff" fillOpacity="0.8" />
          <circle cx="65" cy="75" r="2.2" fill="#ffffff" fillOpacity="0.65" />
        </Medallion>
      );

    case "gallbladder-3":
      /* Recovery & Follow-Up — Fast-Track 24h Clock Shield */
      return (
        <Medallion uid="g3" accent="#22c55e">
          <circle cx="70" cy="70" r="25" fill="#ffffff" stroke={`url(#tp-emerald-g3)`} strokeWidth="3.5" />
          <path d="M70 45a25 25 0 0125 25" fill="none" stroke="#047857" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M60 71l7 7 15-15" fill="none" stroke="#059669" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70" cy="40" r="4" fill={`url(#tp-emerald-g3)`} />
        </Medallion>
      );

    /* ════════════ PANCREATIC SURGERY ════════════ */
    case "pancreatic-0":
      /* Consultation & Advanced Imaging — Triphasic CT Cross-Section Ring */
      return (
        <Medallion uid="p0" accent="#14bb3e">
          <circle cx="70" cy="70" r="27" fill="none" stroke={`url(#tp-metal-p0)`} strokeWidth="5" />
          <circle cx="70" cy="70" r="20" fill="#dcfce7" stroke="#059669" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M56 72c3-5 8-3 12-2 4 1 8 1 11-2 2.5-2.5 6-1 6 3s-2.5 6-6 6c-4 0-6-2-10-2-4 0-9 1-13-3z" fill={`url(#tp-emerald-p0)`} stroke="#064e3b" strokeWidth="1.6" />
          <line x1="70" y1="40" x2="70" y2="50" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="70" y1="90" x2="70" y2="100" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
        </Medallion>
      );

    case "pancreatic-1":
      /* Multidisciplinary Planning — 4-Specialist MDT Tumor Board Network */
      return (
        <Medallion uid="p1" accent="#10b981">
          <circle cx="70" cy="70" r="19" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="70" cy="46" r="7" fill={`url(#tp-emerald-p1)`} stroke="#ffffff" strokeWidth="2" />
          <circle cx="94" cy="70" r="7" fill={`url(#tp-emerald-p1)`} stroke="#ffffff" strokeWidth="2" />
          <circle cx="70" cy="94" r="7" fill={`url(#tp-emerald-p1)`} stroke="#ffffff" strokeWidth="2" />
          <circle cx="46" cy="70" r="7" fill={`url(#tp-emerald-p1)`} stroke="#ffffff" strokeWidth="2" />
          <circle cx="70" cy="70" r="9" fill={`url(#tp-metal-p1)`} />
          <path d="M66.5 70l2.5 2.5 5-5" fill="none" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </Medallion>
      );

    case "pancreatic-2":
      /* Pancreatic Resection — Pancreas Anatomy + Whipple Transection Line */
      return (
        <Medallion uid="p2" accent="#14bb3e">
          <path d="M41 72c5-8 14-5 20-3 6 2 13 2 18-3 5-5 13-2 13 6s-5 12-13 12c-7 0-11-4-18-4-7 0-15 3-20-8z" fill={`url(#tp-emerald-p2)`} stroke="#064e3b" strokeWidth="2" />
          <path d="M49 71c9 2 18 2 30 1" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.8" strokeLinecap="round" />
          {/* Resection plane */}
          <line x1="73" y1="50" x2="73" y2="92" stroke="#0f172a" strokeWidth="2.4" strokeDasharray="3.5 3" strokeLinecap="round" />
          <circle cx="73" cy="50" r="3.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
        </Medallion>
      );

    case "pancreatic-3":
      /* Recovery & Oncologic Follow-Up — Shield + Radar Surveillance Rings */
      return (
        <Medallion uid="p3" accent="#22c55e">
          <path d="M70 39l23 8.5v18.5c0 16-9.5 26-23 31-13.5-5-23-15-23-31V47.5L70 39z" fill={`url(#tp-emerald-p3)`} stroke="#064e3b" strokeWidth="2.2" />
          <circle cx="70" cy="66" r="12" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.8" />
          <circle cx="70" cy="66" r="6" fill="#ffffff" />
          <path d="M67 66l2 2 4-4" fill="none" stroke="#047857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Medallion>
      );

    /* ════════════ BILIARY TRACT SURGERY ════════════ */
    case "biliary-0":
      /* Consultation & Biliary Imaging — Bifurcating MRCP Duct Tree */
      return (
        <Medallion uid="b0" accent="#14bb3e">
          <circle cx="70" cy="70" r="26" fill="#ecfdf5" stroke={`url(#tp-metal-b0)`} strokeWidth="2.6" />
          <path d="M54 50l16 15M86 50L70 65M70 65v26M70 76l-10 8" fill="none" stroke={`url(#tp-emerald-b0)`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70" cy="65" r="4.5" fill="#ffffff" stroke="#047857" strokeWidth="2" />
        </Medallion>
      );

    case "biliary-1":
      /* Drainage & Surgical Planning — Stent Decompression Tube & Flow Arrows */
      return (
        <Medallion uid="b1" accent="#10b981">
          <rect x="62" y="42" width="16" height="54" rx="8" fill="#bbf7d0" stroke="#047857" strokeWidth="2.2" />
          <line x1="70" y1="49" x2="70" y2="87" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M64 78l6 9 6-9" fill="none" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="50" y1="60" x2="58" y2="60" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="82" y1="60" x2="90" y2="60" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
        </Medallion>
      );

    case "biliary-2":
      /* Biliary Reconstruction Surgery — Hepaticojejunostomy Y-Anastomosis */
      return (
        <Medallion uid="b2" accent="#14bb3e">
          <path d="M52 44l18 17M88 44L70 61M70 61v10" fill="none" stroke={`url(#tp-metal-b2)`} strokeWidth="4" strokeLinecap="round" />
          {/* Anastomosis suture collar */}
          <rect x="61" y="70" width="18" height="6" rx="3" fill="#ffffff" stroke="#047857" strokeWidth="2" />
          {/* Roux loop */}
          <path d="M53 95V83c0-6 7-10 17-10s17 4 17 10v12" fill="none" stroke={`url(#tp-emerald-b2)`} strokeWidth="5" strokeLinecap="round" />
        </Medallion>
      );

    case "biliary-3":
    default:
      /* Recovery & Long-Term Surveillance — Biliary Patency Shield & Check */
      return (
        <Medallion uid="b3" accent="#22c55e">
          <path d="M70 38l24 9v19c0 16.5-10 27-24 32-14-5-24-15.5-24-32V47l24-9z" fill={`url(#tp-emerald-b3)`} stroke="#064e3b" strokeWidth="2.2" />
          <circle cx="70" cy="66" r="14" fill="#ffffff" />
          <path d="M63 66l5 5 10-10" fill="none" stroke="#047857" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </Medallion>
      );
  }
};
