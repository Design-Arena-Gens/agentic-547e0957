"use client";

import { useEffect, useState } from "react";

const particles = Array.from({ length: 28 }, (_, i) => i);

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <main className={`scene ${isMounted ? "scene--mounted" : ""}`}>
      <div className="scene__aura" />
      <div className="scene__veil" />
      <div className="scene__particles">
        {particles.map((particle) => (
          <span
            key={particle}
            className={`particle particle--${(particle % 7) + 1}`}
          />
        ))}
      </div>

      <article className="legend">
        <header>
          <p className="legend__tag">ملحمة روحانية</p>
          <h1>الشيخ أحمد ضد العفريت</h1>
        </header>
        <p className="legend__subtitle">
          الشيخ أحمد يتوشح درعًا حديديًا من العصور الوسطى، يتدفق النور من بين
          ألواحه، وسيفه يلوح بضراوة ليشق ظلام العفريت المخيف.
        </p>
        <ul className="legend__details">
          <li>درع مطعّم بالنقوش الهندسية المضيئة</li>
          <li>خوذة حديدية تغطي الرأس مع فتحة ضيقة للعينين</li>
          <li>عفريت ذو قرون ملتهبة وأجنحة دخانية</li>
          <li>شرارة ذهبية تتطاير مع كل ضربة من السيف</li>
        </ul>
        <p className="legend__note">
          استمع إلى نبض اللحظة، حيث يتحد الإيمان مع الحديد ليبدد الرعب.
        </p>
      </article>

      <section className="battle">
        <Illustration />
      </section>
    </main>
  );
}

function Illustration() {
  return (
    <svg
      className="battle__canvas"
      viewBox="0 0 960 640"
      role="img"
      aria-labelledby="battleTitle battleDesc"
    >
      <title id="battleTitle">معركة الشيخ أحمد مع العفريت</title>
      <desc id="battleDesc">
        شيخ روحاني يرتدي درعًا حديديًا يضرب عفريتًا مخيفًا بسيف لامع في ساحة
        معركة تكتنفها الأضواء الصوفية.
      </desc>
      <defs>
        <linearGradient id="steel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fdfcff" />
          <stop offset="45%" stopColor="#9aa7c2" />
          <stop offset="100%" stopColor="#4a566d" />
        </linearGradient>
        <linearGradient id="steelGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4f8ff" />
          <stop offset="60%" stopColor="#8ba0ff" />
          <stop offset="100%" stopColor="#394c9c" />
        </linearGradient>
        <linearGradient id="goldenStrike" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffd977" />
          <stop offset="55%" stopColor="#ffab2d" />
          <stop offset="100%" stopColor="#ff5f45" />
        </linearGradient>
        <radialGradient id="demonSkin" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#ff7a59" />
          <stop offset="70%" stopColor="#711d2c" />
          <stop offset="100%" stopColor="#28060b" />
        </radialGradient>
        <radialGradient id="mysticAura" cx="50%" cy="50%" r="80%">
          <stop offset="0%" stopColor="rgba(142, 188, 255, 0.9)" />
          <stop offset="100%" stopColor="rgba(13, 35, 58, 0)" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="infernoGlow">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect
        x="0"
        y="0"
        width="960"
        height="640"
        fill="url(#mysticAura)"
        opacity="0.85"
      />

      <g className="sheikh">
        <path
          d="M420 400 C400 420 360 480 350 520 L430 520 L470 520 C470 520 455 410 450 380 Z"
          fill="url(#steel)"
        />
        <path
          d="M430 360 C420 330 420 300 460 300 C510 300 500 340 490 360 C480 380 450 380 430 360 Z"
          fill="url(#steelGlow)"
        />
        <path
          d="M466 248 C482 256 498 276 498 302 L498 320 C498 320 470 332 450 330 L450 298 C450 277 454 256 466 248 Z"
          fill="url(#steel)"
        />
        <ellipse cx="470" cy="240" rx="34" ry="42" fill="url(#steelGlow)" />
        <path
          d="M452 230 C452 210 464 196 480 196 C496 196 508 210 508 230 L508 240 C490 246 470 248 452 240 Z"
          fill="#28314d"
        />
        <path
          d="M458 242 C470 254 490 252 502 242 C502 242 502 260 496 270 C488 284 466 284 458 270 C452 260 458 242 458 242 Z"
          fill="#0d152b"
        />
        <path
          d="M510 310 C530 310 610 260 610 260 L640 278 L552 338 L522 342 Z"
          fill="url(#steel)"
        />
        <path
          d="M640 180 L666 190 L590 356 L560 344 Z"
          fill="url(#goldenStrike)"
          filter="url(#glow)"
        />
        <path
          d="M640 180 L674 120 L708 140 L680 196 Z"
          fill="#f6f1ff"
          opacity="0.8"
        />
        <path
          d="M605 320 C650 330 710 355 740 370 L706 420 C670 403 622 380 592 362 Z"
          fill="url(#steel)"
        />
        <path
          d="M350 520 Q380 532 406 548 Q430 562 460 562 Q498 562 528 548 Q560 532 590 520 Z"
          fill="#0f192b"
          opacity="0.65"
        />
        <circle
          cx="510"
          cy="220"
          r="12"
          fill="#7fa8ff"
          opacity="0.9"
          filter="url(#glow)"
        />
        <circle
          cx="484"
          cy="212"
          r="6"
          fill="#f4f8ff"
          opacity="0.35"
          filter="url(#glow)"
        />
      </g>

      <g className="demon">
        <path
          d="M680 440 C730 420 780 380 802 340 C820 304 812 270 780 242 C752 218 712 220 692 252 C670 288 650 332 642 360 C632 394 646 426 668 440 Z"
          fill="url(#demonSkin)"
        />
        <path
          d="M708 228 C710 210 728 186 760 176 C790 168 812 174 820 190 C828 206 818 228 792 240 C766 250 724 250 708 228 Z"
          fill="#ff3b3b"
        />
        <path
          d="M784 188 L808 174 L814 204 L792 218 Z"
          fill="#ffd355"
        />
        <path
          d="M670 328 C690 310 720 306 744 324 C772 346 770 382 742 404 C712 430 674 404 666 368 Z"
          fill="#18060a"
          opacity="0.55"
        />
        <path
          d="M640 410 C612 430 592 452 590 486 C588 520 606 544 638 548 C674 552 702 530 710 500 C718 468 694 440 664 426 Z"
          fill="#330a16"
        />
        <path
          d="M812 348 C832 328 870 320 898 332 C922 344 932 372 922 396 C914 416 884 428 854 420 C822 412 806 380 812 348 Z"
          fill="#451020"
        />
        <path
          d="M760 424 C780 430 798 444 808 464 C820 490 812 522 790 538 C768 556 734 554 716 534 C698 514 700 480 724 452 Z"
          fill="#2a0713"
        />
        <path
          d="M640 410 C650 398 662 394 676 398 C688 402 698 414 700 430 C702 452 690 470 668 470 C646 470 632 454 632 432 C632 420 634 414 640 410 Z"
          fill="#5c1023"
        />
        <circle
          cx="748"
          cy="288"
          r="18"
          fill="#ffd966"
          filter="url(#infernoGlow)"
        />
        <circle cx="744" cy="286" r="8" fill="#1f0408" />
        <path
          d="M780 276 C782 256 802 250 818 258 C836 268 838 286 824 302 C814 314 792 308 786 294"
          fill="none"
          stroke="#ffd977"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      <g className="sparks" strokeLinecap="round">
        <path
          d="M606 220 Q640 210 676 224"
          stroke="url(#goldenStrike)"
          strokeWidth="10"
          filter="url(#glow)"
        />
        <path
          d="M578 262 Q622 250 668 266"
          stroke="url(#goldenStrike)"
          strokeWidth="6"
          opacity="0.9"
        />
        <path
          d="M594 292 Q640 280 686 296"
          stroke="url(#goldenStrike)"
          strokeWidth="6"
          opacity="0.7"
        />
        <circle cx="620" cy="256" r="6" fill="#fff2cc" opacity="0.9" />
        <circle cx="644" cy="240" r="10" fill="#ffd977" opacity="0.6" />
        <circle cx="662" cy="260" r="4" fill="#ffe4a3" opacity="0.8" />
      </g>
    </svg>
  );
}
