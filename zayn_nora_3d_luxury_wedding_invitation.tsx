import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  type TouchEvent
} from 'react';
import {
  Volume2,
  VolumeX,
  Globe,
  Sparkles,
  Heart,
  Calendar,
  Clock,
  MapPin,
  Mail,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Edit3,
  ImagePlus,
  RotateCcw
} from 'lucide-react';

const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Sattva+Lawns+Bhubaneswar';

const WEDDING_FESTIVITIES = [
  {
    title: 'Haldi & Mehendi',
    time: 'Tuesday, 26 January 2027 · 10:30 AM IST',
    venue: 'Sattva Lawns, Bhubaneswar',
    dressCode: 'Shades of Marigold & Ivory',
    palette: ['#f2b705', '#fdfaf5']
  },
  {
    title: 'Sangeet Soirée',
    time: 'Tuesday, 26 January 2027 · 7:00 PM IST',
    venue: 'Sattva Lawns, Bhubaneswar',
    dressCode: 'Regal Indo-Western & Sparkle',
    palette: ['#e8a0b0', '#cfae70']
  },
  {
    title: 'Shubh Vivah',
    time: 'Wednesday, 27 January 2027 · 7:00 PM IST (Baraat & Pheras)',
    venue: 'Sattva Lawns, Bhubaneswar',
    dressCode: 'Traditional Royal Indian',
    palette: ['#8c1d32', '#cfae70']
  },
  {
    title: 'Grand Reception (An Evening of Toast & Music)',
    time: 'Friday, 29 January 2027 · 8:30 PM IST',
    venue: 'Sattva Lawns, Bhubaneswar, Odisha',
    dressCode: 'Royal Festive & Formal — Sage & Gold',
    palette: ['#9caf88', '#cfae70']
  }
];

/* ============================================================================
   TRANSLATIONS DICTIONARY (ENGLISH LTR & ARABIC RTL)
   ============================================================================ */
const TRANSLATIONS = {
  en: {
    tapToOpen: 'TAP TO OPEN',
    langSwitch: 'Arabic',
    replayIntro: 'Replay Intro',
    invocation: '॥ श्री गणेशाय नमः ॥',
    gettingMarried: "We're getting married",
    familyLine: 'Together with their families',
    groomName: 'Aurobinda',
    groomDetails: ['Son of Mr. Rabinarayan Dash', 'Mrs. Arundhati Dash'],
    brideName: 'Swati',
    brideDetails: ['Daughter of Mr. Banshidhar Patra', 'Mrs. Manashi Patra'],
    scroll: 'SCROLL',
    blessing: 'joyfully invite you to celebrate the beginning of their forever',
    closingMessage: "We can't wait to celebrate with you",
    hostSignoff: 'With love, the Patra & Dash families',
    weddingHashtag: '#SwatiWedsAurobinda',
    scratchHeading: 'Scratch to Reveal',
    scratchRevealedHeading: 'Our forever begins',
    scratchSub: 'Gently rub the shimmering heart',
    youreInvited: "You're Invited",
    weddingDate: '27 January 2027',
    weddingDay: 'Wednesday',
    weddingTime: '7:00 PM IST · Baraat & Pheras',
    autoReveal: 'Tap to auto-reveal',
    saveTheDate: 'SAVE THE DATE',
    countdownTitle: 'Counting Down to Forever',
    days: 'DAYS',
    hours: 'HOURS',
    minutes: 'MINUTES',
    seconds: 'SECONDS',
    timelineTitle: 'Wedding Festivities',
    venueTitle: 'Venue',
    venueName: 'Sattva Lawns',
    venueCity: 'Bhubaneswar, Odisha',
    openInMaps: 'Open in Maps',
    viewGoogleMaps: 'View on Google Maps',
    rsvpTitle: 'RSVP',
    fullName: 'Full Name *',
    fullNamePh: 'Your full name',
    email: 'Email *',
    emailPh: 'you@example.com',
    attending: 'Will you be attending? *',
    selectOption: 'Select...',
    accepts: 'Joyfully Accepts',
    declines: 'Regretfully Declines',
    guestCount: 'Number of Guests',
    yourMessage: 'Your Message',
    messagePh: 'Write your wishes...',
    submitRsvp: 'Send RSVP',
    rsvpThanks: 'Thank You,',
    rsvpAcceptMsg: 'We are overjoyed to celebrate our special day with you!',
    rsvpDeclineMsg: 'Thank you for letting us know. You will be dearly missed.',
    editResponse: 'Edit Response',
    icsDownloaded: 'Calendar invite downloaded!'
  },
  ar: {
    tapToOpen: 'اضغط للفتح',
    langSwitch: 'English',
    replayIntro: 'إعادة العرض',
    invocation: '॥ श्री गणेशाय नमः ॥',
    gettingMarried: 'نحن نتزوج',
    familyLine: 'مع عائلتيهما',
    groomName: 'أوروبيندا',
    groomDetails: ['ابن السيد رابينارايان داش', 'السيدة أرونداتي داش'],
    brideName: 'سواتي',
    brideDetails: ['ابنة السيد بانشيدار باترا', 'السيدة ماناشي باترا'],
    scroll: 'مرر للأسفل',
    blessing: 'يسرّهما دعوتكم للاحتفال ببداية حياتهما الأبدية معاً',
    closingMessage: 'نتطلع إلى الاحتفال معكم',
    hostSignoff: 'بكل حب، عائلتا باترا وداش',
    weddingHashtag: '#SwatiWedsAurobinda',
    scratchHeading: 'اكشط للكشف',
    scratchRevealedHeading: 'تبدأ حكايتنا للأبد',
    scratchSub: 'امسح القلب اللامع برفق',
    youreInvited: 'أنت مدعو',
    weddingDate: '27 يناير 2027',
    weddingDay: 'الأربعاء',
    weddingTime: '7:00 مساءً بتوقيت الهند · بارات وفيراس',
    autoReveal: 'اضغط للكشف التلقائي',
    saveTheDate: 'احفظ التاريخ',
    countdownTitle: 'العد التنازلي للأبد',
    days: 'أيام',
    hours: 'ساعات',
    minutes: 'دقائق',
    seconds: 'ثواني',
    timelineTitle: 'احتفالات الزفاف',
    venueTitle: 'المكان',
    venueName: 'Sattva Lawns',
    venueCity: 'بوبانسوار، أوديشا',
    openInMaps: 'افتح في الخرائط',
    viewGoogleMaps: 'عرض على خرائط جوجل',
    rsvpTitle: 'تأكيد الحضور',
    fullName: 'الاسم الكامل *',
    fullNamePh: 'أدخل اسمك الكامل',
    email: 'البريد الإلكتروني *',
    emailPh: 'you@example.com',
    attending: 'هل ستحضر الحفل؟ *',
    selectOption: 'اختر...',
    accepts: 'أقبل الدعوة بكل سرور',
    declines: 'أعتذر عن الحضور',
    guestCount: 'عدد الضيوف',
    yourMessage: 'رسالتك وتمنياتك',
    messagePh: 'اكتب تمنياتك للعروسين...',
    submitRsvp: 'إرسال الرد',
    rsvpThanks: 'شكراً لك،',
    rsvpAcceptMsg: 'يسعدنا جداً الاحتفال بيومنا المميز معك!',
    rsvpDeclineMsg: 'شكراً لإبلاغنا، سنفتقد وجودك معنا.',
    editResponse: 'تعديل الرد',
    icsDownloaded: 'تم تحميل ملف التقويم!'
  }
};

/* ============================================================================
   BAROQUE PLAQUE SVG (SCALLOPED DIAMOND-OVAL CREST WITH 3D IVORY PEARLS)
   ============================================================================ */
function BaroquePlaqueSVG({ label, isOpening }: { label: string; isOpening: boolean }) {
  return (
    <div className={`royal-seal relative flex items-center justify-center select-none ${isOpening ? 'is-opening' : ''}`}>
      <div className="royal-seal-inner flex flex-col items-center justify-center text-center">
        <span className="royal-seal-monogram font-script">Z <span>&amp;</span> N</span>
        <span className="royal-seal-label font-cinzel">{label}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   DEEP 3D BLIND-EMBOSSED BOTANICAL RELIEF + COTTON PAPER GRAIN
   ============================================================================ */
function EmbossedDoorArt({ side }: { side: 'left' | 'right' }) {
  const isRight = side === 'right';
  const reliefId = `blind-emboss-${side}`;
  const grainId = `cotton-grain-${side}`;

  return (
    <svg className="w-full h-full" viewBox="0 0 215 820" preserveAspectRatio="xMidYMid slice">
      <defs>
        {/* Fine Cotton Paper Grain via feTurbulence */}
        <filter id={grainId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.09" />
          </feComponentTransfer>
        </filter>

        {/* Deep 3D Blind-Embossed Relief Filter (Top-Left Highlight + Deep Bottom-Right Shadow) */}
        <filter id={reliefId} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="2.2" dy="2.8" stdDeviation="1.5" floodColor="rgba(22, 32, 16, 0.58)" />
          <feDropShadow dx="-1.4" dy="-1.4" stdDeviation="0.9" floodColor="#D7E3C8" floodOpacity="0.65" />
        </filter>
      </defs>

      {/* Organic Sweeping Olive Branches, Olives & Wildflower Sprigs */}
      <g
        filter={`url(#${reliefId})`}
        transform={isRight ? 'translate(215, 0) scale(-1, 1)' : undefined}
        fill="#7E916F"
        stroke="#6B7E5C"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Upper Sweeping Olive Branch */}
        <path d="M-8,295 C42,235 88,162 162,74" fill="none" strokeWidth="3.2" />
        <path d="M26,255 C8,215 14,172 34,158 C46,190 42,226 26,255 Z" />
        <path d="M56,214 C90,200 124,208 134,226 C100,234 72,228 56,214 Z" />
        <path d="M74,186 C56,144 64,104 86,92 C98,126 92,158 74,186 Z" />
        <path d="M104,148 C138,136 170,144 180,162 C148,168 120,162 104,148 Z" />
        <path d="M126,118 C114,82 124,48 144,38 C152,68 144,96 126,118 Z" />
        <path d="M150,86 C174,64 192,48 198,28 C176,34 158,56 150,86 Z" />
        {/* Small Raised Olives */}
        <ellipse cx="64" cy="198" rx="6.5" ry="9.5" transform="rotate(28 64 198)" />
        <ellipse cx="92" cy="166" rx="6" ry="9" transform="rotate(-18 92 166)" />

        {/* Lower Sweeping Olive Branch */}
        <path d="M12,790 C54,675 96,570 156,485" fill="none" strokeWidth="3.2" />
        <path d="M44,705 C14,664 16,620 38,604 C54,638 56,672 44,705 Z" />
        <path d="M64,655 C102,642 136,650 148,668 C112,676 82,670 64,655 Z" />
        <path d="M84,602 C58,562 66,520 88,508 C102,542 98,574 84,602 Z" />
        <path d="M106,562 C142,548 172,556 184,574 C150,582 122,576 106,562 Z" />
        <path d="M128,522 C116,486 128,452 148,442 C156,472 146,500 128,522 Z" />
        <ellipse cx="78" cy="628" rx="6.5" ry="9.5" transform="rotate(24 78 628)" />
        <ellipse cx="116" cy="542" rx="6" ry="9" transform="rotate(-22 116 542)" />

        {/* Outer Edge Delicate Wildflower Sprig */}
        <path d="M24,450 C18,395 28,345 14,295" fill="none" strokeWidth="2.2" />
        <circle cx="24" cy="402" r="5" />
        <circle cx="34" cy="390" r="4.5" />
        <circle cx="14" cy="378" r="5" />
        <circle cx="28" cy="356" r="4.5" />
        <circle cx="16" cy="336" r="5" />
      </g>

      {/* Matte Cotton Paper Grain Overlay */}
      <rect width="215" height="820" filter={`url(#${grainId})`} opacity="0.9" pointerEvents="none" />
    </svg>
  );
}

/* ============================================================================
   LUXURY FLORAL CAROUSEL SLIDES (4 CURATED ARTISTIC EDITORIAL SCENES)
   ============================================================================ */
const STORY_CARDS = [
  {
    id: 1,
    title: 'First Hello',
    subtitle: 'Where two paths softly met',
    dateStamp: '',
    bg: 'from-[#EFE6D5] via-[#E5D7BF] to-[#D4C3A3]',
    accent: '#6F7D5D',
    rose: '#E8C5BA'
  },
  {
    id: 2,
    title: 'The Proposal',
    subtitle: 'A quiet yes under golden skies',
    dateStamp: '',
    bg: 'from-[#F3E9D8] via-[#E8D5B8] to-[#D8BE96]',
    accent: '#8B6D43',
    rose: '#F6E7D4'
  },
  {
    id: 3,
    title: 'Together Forever',
    subtitle: 'Hand in hand through every season',
    dateStamp: '',
    bg: 'from-[#E9EBE3] via-[#D9DFCE] to-[#C2CCB4]',
    accent: '#3E4F38',
    rose: '#E7B9B1'
  },
  {
    id: 4,
    title: 'Counting the Days',
    subtitle: '27 January 2027 · Bhubaneswar',
    dateStamp: 'A & S · 27 · 01 · 2027',
    bg: 'from-[#F5EEE2] via-[#E6DAC7] to-[#D5C3A8]',
    accent: '#7A5F38',
    rose: '#F1D4C8'
  }
];

/* ============================================================================
   DECORATIVE HEART DIVIDER & SCROLL-TRIGGERED REVEAL WRAPPER
   ============================================================================ */
function HeartDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 opacity-75 ${className}`}>
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C5A87A]" />
      <Heart className="w-3 h-3 fill-[#8B6D43] text-[#8B6D43]" />
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#C5A87A]" />
    </div>
  );
}

function RevealSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </section>
  );
}

/* ============================================================================
   MAIN APPLICATION COMPONENT
   ============================================================================ */
export default function App() {
  /* --- Opening 3D Animation States --- */
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [curtainsParted, setCurtainsParted] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [scrollUnlocked, setScrollUnlocked] = useState(false);

  /* --- Custom Exact-Image Cover State (e.g., image_0b8365.jpg) --- */
  const [customCoverUrl, setCustomCoverUrl] = useState<string | null>(null);
  const coverFileInputRef = useRef<HTMLInputElement>(null);

  /* --- Language & Audio States --- */
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [audioOn, setAudioOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioTimerRef = useRef<number | null>(null);

  /* --- Scratch-to-Reveal & Confetti States --- */
  const scratchCanvasRef = useRef<HTMLCanvasElement>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const isScratchingRef = useRef(false);
  const scratchMoveCountRef = useRef(0);
  type ConfettiParticle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    rot: number;
    vRot: number;
    life: number;
  };
  const confettiParticlesRef = useRef<ConfettiParticle[]>([]);
  const confettiAnimatingRef = useRef(false);

  /* --- Story Carousel, Countdown & RSVP States --- */
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const [countdown, setCountdown] = useState({ d: '00', h: '00', m: '00', s: '00' });
  const [toastMsg, setToastMsg] = useState('');

  const [rsvpData, setRsvpData] = useState({
    name: '',
    email: '',
    attending: '',
    guests: '1',
    message: ''
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [rsvpError, setRsvpError] = useState('');
  const [floatingControlsVisible, setFloatingControlsVisible] = useState(false);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  /* --- Toast Notification Helper --- */
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  }, []);

  /* --- Lock Body Scroll Until Doors Open --- */
  useEffect(() => {
    if (!scrollUnlocked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [scrollUnlocked]);

  useEffect(() => {
    const updateFloatingControls = () => {
      setFloatingControlsVisible(window.scrollY > 80);
    };
    updateFloatingControls();
    window.addEventListener('scroll', updateFloatingControls, { passive: true });
    return () => window.removeEventListener('scroll', updateFloatingControls);
  }, []);

  /* --- Multi-Stage 3D Opening Sequence --- */
  const handleOpenDoors = useCallback(() => {
    if (doorsOpen) return;
    setDoorsOpen(true);

    // Stage 2: Silk curtains sweep outward at 600ms
    setTimeout(() => {
      setCurtainsParted(true);
    }, 600);

    // Stage 3: Hero calligraphy stagger-fades upward
    setTimeout(() => {
      setHeroRevealed(true);
    }, 1150);

    // Keep the hero in place until the curtains finish opening and the artwork is revealed.
    setTimeout(() => {
      setScrollUnlocked(true);
    }, 2950);
  }, [doorsOpen]);

  const handleCustomCoverUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customCoverUrl) URL.revokeObjectURL(customCoverUrl);
    const url = URL.createObjectURL(file);
    setCustomCoverUrl(url);
    showToast('Custom cover applied to 3D doors!');
    // Replay closed doors so user sees their exact cover immediately
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollUnlocked(false);
    setHeroRevealed(false);
    setCurtainsParted(false);
    setDoorsOpen(false);
  };

  const handleResetCover = () => {
    if (customCoverUrl) URL.revokeObjectURL(customCoverUrl);
    setCustomCoverUrl(null);
    if (coverFileInputRef.current) coverFileInputRef.current.value = '';
    showToast('Restored built-in embossed cover');
  };

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setScrollUnlocked(false);
      setHeroRevealed(false);
      setCurtainsParted(false);
      setDoorsOpen(false);
    }, 320);
  }, []);

  /* --- Web Audio API Ambient Harp/Chime Synthesizer --- */
  const toggleAudio = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass =
          window.AudioContext ||
          (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioContextClass) {
          showToast('Audio unavailable in this browser');
          return;
        }
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      if (audioOn) {
        setAudioOn(false);
        if (audioTimerRef.current !== null) clearInterval(audioTimerRef.current);
      } else {
        setAudioOn(true);
        const chords = [
          [261.63, 329.63, 392.0, 493.88],
          [220.0, 261.63, 329.63, 392.0],
          [174.61, 220.0, 261.63, 329.63],
          [196.0, 246.94, 293.66, 392.0]
        ];
        let step = 0;

        const playArpeggio = () => {
          const now = ctx.currentTime;
          const notes = chords[step % chords.length];
          step += 1;
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.16);
            gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
            gain.gain.exponentialRampToValueAtTime(0.028, now + idx * 0.16 + 0.3);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 3.0);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.16);
            osc.stop(now + idx * 0.16 + 3.2);
          });
        };

        playArpeggio();
        audioTimerRef.current = setInterval(playArpeggio, 3400);
      }
    } catch {
      showToast('Audio unavailable in this browser');
    }
  };

  useEffect(() => {
    return () => {
      if (audioTimerRef.current !== null) clearInterval(audioTimerRef.current);
    };
  }, []);

  /* --- Confetti Shower Canvas Engine --- */
  const launchConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const colors = ['#C5A87A', '#6F7D60', '#EAD8BC', '#3E4F38', '#D8B982'];

    for (let i = 0; i < 95; i++) {
      confettiParticlesRef.current.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
        y: window.innerHeight * 0.44 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 8.5,
        vy: -Math.random() * 9.5 - 2,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        life: 1
      });
    }

    if (confettiAnimatingRef.current) return;
    confettiAnimatingRef.current = true;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiParticlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vRot;
        p.life -= 0.0085;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      confettiParticlesRef.current = confettiParticlesRef.current.filter(
        (p) => p.life > 0 && p.y < canvas.height + 20
      );
      if (confettiParticlesRef.current.length > 0) {
        requestAnimationFrame(animate);
      } else {
        confettiAnimatingRef.current = false;
      }
    };
    requestAnimationFrame(animate);
  }, []);

  /* --- Interactive Scratch-to-Reveal Heart Canvas --- */
  useEffect(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, 248, 228);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(124, 212);
    ctx.bezierCurveTo(124, 212, 20, 148, 20, 76);
    ctx.bezierCurveTo(20, 38, 50, 14, 82, 14);
    ctx.bezierCurveTo(103, 14, 118, 26, 124, 40);
    ctx.bezierCurveTo(130, 26, 145, 14, 166, 14);
    ctx.bezierCurveTo(198, 14, 228, 38, 228, 76);
    ctx.bezierCurveTo(228, 148, 124, 212, 124, 212);
    ctx.closePath();
    ctx.clip();

    const grad = ctx.createRadialGradient(102, 78, 12, 124, 114, 142);
    grad.addColorStop(0, '#96A882');
    grad.addColorStop(0.55, '#6F7D60');
    grad.addColorStop(1, '#4E5B42');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 248, 228);

    // Metallic sage & champagne glitter speckles
    for (let i = 0; i < 520; i++) {
      const x = Math.random() * 248;
      const y = Math.random() * 228;
      const r = Math.random() * 1.5 + 0.35;
      ctx.fillStyle = Math.random() > 0.45 ? 'rgba(255, 250, 232, 0.62)' : 'rgba(205, 178, 125, 0.58)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }, []);

  const completeScratch = useCallback(() => {
    if (scratchRevealed) return;
    setScratchRevealed(true);
    launchConfetti();
  }, [scratchRevealed, launchConfetti]);

  const handleScratchMove = (e: TouchEvent<HTMLCanvasElement> | React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratchingRef.current || scratchRevealed) return;
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0]?.clientX ?? 0 : e.clientX;
    const clientY = 'touches' in e ? e.touches[0]?.clientY ?? 0 : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * 248;
    const y = ((clientY - rect.top) / rect.height) * 228;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    scratchMoveCountRef.current += 1;
    if (scratchMoveCountRef.current % 5 === 0) {
      const data = ctx.getImageData(0, 0, 248, 228).data;
      let cleared = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 64) {
        total += 1;
        if (data[i] < 128) cleared += 1;
      }
      // Clear smoothly once >45% scratched (accounting for heart area inside bounding box)
      if (cleared / total > 0.45) {
        completeScratch();
      }
    }
  };

  /* --- Save The Date (.ICS Calendar Generator) --- */
  const handleDownloadICS = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Aurobinda & Swati Wedding//EN',
      'BEGIN:VEVENT',
      'DTSTART:20270127T133000Z',
      'DTEND:20270127T183000Z',
      'SUMMARY:Wedding Ceremony of Aurobinda & Swati',
      'DESCRIPTION:Joyfully invited to celebrate the beginning of their forever.',
      'LOCATION:Sattva Lawns, Bhubaneswar, Odisha',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Swati-Aurobinda-Wedding-Jan-27-2027.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(t.icsDownloaded);
  };

  /* --- Live Ticking Countdown Timer to the wedding time in IST --- */
  useEffect(() => {
    const target = new Date('2027-01-27T13:30:00Z').getTime();

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown({
        d: String(d).padStart(2, '0'),
        h: String(h).padStart(2, '0'),
        m: String(m).padStart(2, '0'),
        s: String(s).padStart(2, '0')
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  /* --- RSVP Form Submit --- */
  const handleRsvpSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!rsvpData.name.trim() || !rsvpData.email.trim() || !rsvpData.attending) {
      setRsvpError('Please complete all required fields.');
      return;
    }
    setRsvpError('');
    setRsvpSubmitted(true);
    if (rsvpData.attending === 'yes') {
      launchConfetti();
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen w-full flex justify-center bg-[#1D2419] bg-[radial-gradient(circle_at_top,_#2E3A28_0%,_#181F15_75%)] text-[#2C241B] selection:bg-[#6F7D60]/30"
    >
      {/* Google Fonts & Custom 3D CSS Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Great+Vibes&display=swap');

        .font-script { font-family: ${isRtl ? "'Amiri', serif" : "'Great Vibes', cursive"}; }
        .font-serif-lux { font-family: ${isRtl ? "'Amiri', serif" : "'Cormorant Garamond', Georgia, serif"}; }
        .font-cinzel { font-family: ${isRtl ? "'Amiri', serif" : "'Cinzel', serif"}; }

        .parchment-grain {
          background-color: #F4EDE1;
          background-image:
            radial-gradient(rgba(111, 125, 96, 0.05) 1px, transparent 0),
            radial-gradient(rgba(139, 109, 67, 0.055) 1px, transparent 0);
          background-size: 22px 22px;
          background-position: 0 0, 11px 11px;
        }

        .sage-paper-door {
          background: linear-gradient(135deg, #96A788 0%, #859876 42%, #5E7052 100%);
        }

        .braided-gold-trim {
          background-image: repeating-linear-gradient(
            180deg,
            #D5B777 0px,
            #8C6A2E 3px,
            #E5CA8E 6px,
            #7D5E28 9px
          );
          box-shadow: inset 1px 0 0 rgba(255,245,215,0.5), inset -1px 0 0 rgba(48,34,12,0.55);
        }

        .silk-pleats {
          background: repeating-linear-gradient(
            90deg,
            #E9DCC8 0px,
            #F7EFE2 11px,
            #DCC8AA 22px,
            #C8B08B 31px,
            #E9DCC8 43px
          );
          box-shadow: inset 0 0 38px rgba(122, 92, 52, 0.28);
        }

        @keyframes plaquePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.025); }
        }
        .animate-plaque-pulse {
          animation: plaquePulse 3.2s ease-in-out infinite;
        }

        @keyframes waterRipple {
          0%, 100% { transform: scaleX(0.88); opacity: 0.72; }
          50% { transform: scaleX(1.08); opacity: 0.35; }
        }
        .animate-ripple {
          transform-origin: center;
          animation: waterRipple 3.2s ease-in-out infinite;
        }

        @keyframes waterArc {
          0% { stroke-dashoffset: 18; opacity: 0.9; }
          100% { stroke-dashoffset: 0; opacity: 0.45; }
        }
        .animate-arc {
          animation: waterArc 1.4s linear infinite;
        }
      `}</style>

      {/* Global Confetti Shower Canvas */}
      <canvas
        ref={confettiCanvasRef}
        className="fixed inset-0 w-screen h-screen pointer-events-none z-[100]"
      />

      {/* Toast Notification Pill */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[90] px-4 py-2 rounded-full bg-[#3E4F38] text-[#FAF6EE] font-cinzel text-[10.5px] tracking-wider shadow-xl whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}

      {/* Centered Mobile-First Invitation Shell (430px on Desktop) */}
      <div className="invitation-shell relative w-full max-w-[430px] min-h-screen parchment-grain font-serif-lux shadow-[0_24px_70px_rgba(0,0,0,0.48)] overflow-x-hidden">
        {/* Top-Right Floating Audio Toggle */}
        <div className="invitation-top-controls fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 flex justify-end pointer-events-none z-[70]">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={audioOn ? 'Mute ambient music' : 'Play ambient music'}
            className="pointer-events-auto w-9 h-9 rounded-full bg-white/80 backdrop-blur-md border border-[#C5A87A]/45 shadow-lg flex items-center justify-center text-[#2C241B] hover:bg-white transition active:scale-95"
          >
            {audioOn ? (
              <Volume2 className="w-4 h-4 text-[#3E4F38]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#6B5E4F]" />
            )}
          </button>
        </div>

        {/* Bottom-Left & Bottom-Right: Language, Custom Cover & Replay Intro Pills */}
        <div
          className={`invitation-bottom-controls fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 flex items-center justify-between gap-2 pointer-events-none z-[70] transition-opacity duration-300 ${
            floatingControlsVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
            className="invitation-language-button pointer-events-auto flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#C5A87A]/45 shadow-lg text-[#2C241B] hover:bg-white transition active:scale-95 font-cinzel text-[10.5px] tracking-wider font-medium"
          >
            <Globe className="w-3.5 h-3.5 text-[#3E4F38]" />
            <span>{t.langSwitch}</span>
          </button>

          <div className="invitation-bottom-actions flex items-center gap-1.5 pointer-events-auto">
            <input
              ref={coverFileInputRef}
              type="file"
              accept="image/*"
              onChange={handleCustomCoverUpload}
              className="hidden"
            />
            {customCoverUrl ? (
              <button
                type="button"
                onClick={handleResetCover}
                title="Reset to built-in embossed cover"
                className="invitation-custom-button flex items-center gap-1 px-3 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#C5A87A]/45 shadow-lg text-[#6B5229] hover:bg-white transition active:scale-95 font-cinzel text-[10px] tracking-wider"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="invitation-reset-label">Reset</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => coverFileInputRef.current?.click()}
                title="Upload your exact cover image"
                className="invitation-custom-button flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#C5A87A]/45 shadow-lg text-[#2C241B] hover:bg-white transition active:scale-95 font-cinzel text-[10px] tracking-wider"
              >
                <ImagePlus className="w-3.5 h-3.5 text-[#8B6D43]" />
                <span>Custom Cover</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReplayIntro}
              className="invitation-replay-button flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#C5A87A]/45 shadow-lg text-[#3E4F38] hover:bg-white transition active:scale-95 font-cinzel text-[10px] tracking-wider font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8B6D43]" />
              <span>{t.replayIntro}</span>
            </button>
          </div>
        </div>

        {/* ====================================================================
            STAGE 1: EMBOSSED SAGE-GREEN DOUBLE DOORS
            ==================================================================== */}
        <div
          role="button"
          tabIndex={doorsOpen ? -1 : 0}
          onClick={handleOpenDoors}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenDoors();
            }
          }}
          aria-label="Tap to open wedding invitation"
          className={`opening-door-stage fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[100dvh] z-[60] flex cursor-pointer ${
            doorsOpen ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{ perspective: '1800px' }}
        >
          {/* LEFT 3D DOOR PANEL */}
          <div
            className={`opening-door-panel relative w-1/2 h-full sage-paper-door overflow-hidden ${!customCoverUrl ? 'opening-reference-cover' : ''}`}
            style={{
              transformOrigin: 'left center',
              transform: doorsOpen ? 'rotateY(-78deg) translateX(-100%)' : 'rotateY(0deg) translateX(0%)',
              transition: 'transform 1.55s cubic-bezier(0.76, 0, 0.24, 1) 0.18s, box-shadow 1.55s ease 0.18s',
              boxShadow: doorsOpen ? '18px 0 42px rgba(15, 22, 12, 0.62)' : 'none',
              ...(customCoverUrl
                ? {
                    backgroundImage: `url("${customCoverUrl}")`,
                    backgroundSize: '200% 100%',
                    backgroundPosition: '0% center'
                  }
                : {
                    backgroundColor: '#83866C',
                    backgroundImage: "url('./swati-aurobinda-opening-cover.png')",
                    backgroundSize: '200% 100%',
                    backgroundPosition: '0% center',
                    backgroundRepeat: 'no-repeat'
                  })
            }}
          >
            {!customCoverUrl && (
              <>
                <EmbossedDoorArt side="left" />
              </>
            )}
          </div>

          {/* RIGHT 3D DOOR PANEL */}
          <div
            className={`opening-door-panel relative w-1/2 h-full sage-paper-door overflow-hidden ${!customCoverUrl ? 'opening-reference-cover' : ''}`}
            style={{
              transformOrigin: 'right center',
              transform: doorsOpen ? 'rotateY(78deg) translateX(100%)' : 'rotateY(0deg) translateX(0%)',
              transition: 'transform 1.55s cubic-bezier(0.76, 0, 0.24, 1) 0.18s, box-shadow 1.55s ease 0.18s',
              boxShadow: doorsOpen ? '-18px 0 42px rgba(15, 22, 12, 0.62)' : 'none',
              ...(customCoverUrl
                ? {
                    backgroundImage: `url("${customCoverUrl}")`,
                    backgroundSize: '200% 100%',
                    backgroundPosition: '100% center'
                  }
                : {
                    backgroundColor: '#83866C',
                    backgroundImage: "url('./swati-aurobinda-opening-cover.png')",
                    backgroundSize: '200% 100%',
                    backgroundPosition: '100% center',
                    backgroundRepeat: 'no-repeat'
                  })
            }}
          >
            {!customCoverUrl && (
              <>
                <EmbossedDoorArt side="right" />
              </>
            )}
          </div>

        </div>

        {/* ====================================================================
            STAGE 2 & STAGE 3: SILK CURTAINS + HERO COURTYARD & CALLIGRAPHY
            ==================================================================== */}
        <section className={`hero-stage relative w-full h-[100dvh] min-h-[670px] flex flex-col justify-between items-center overflow-hidden ${lang === 'en' ? 'hero-image-mode' : ''}`}>
          <div
            className={`hero-artwork ${heroRevealed && lang === 'en' ? 'is-visible' : ''}`}
            aria-hidden="true"
          >
            <img
              src="./swati-aurobinda-opening-hero.png"
              alt=""
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* STAGE 2: 3D Pleated Champagne Silk Side Curtains */}
          <div className="hero-curtain-layer absolute inset-0 z-30 pointer-events-none overflow-hidden">
            {/* Left Silk Curtain */}
            <div
              className="hero-side-curtain hero-left-curtain absolute top-0 left-0 w-[54%] h-full silk-pleats border-r-4 border-dotted border-[#C5A87A]"
              style={{
                transformOrigin: 'top left',
                transform: curtainsParted
                  ? 'translateX(-104%) translateY(-4%) skewX(-9deg) scaleY(1.02)'
                  : 'translateX(0%) skewX(0deg)',
                transition: 'transform 1.45s cubic-bezier(0.65, 0, 0.25, 1)'
              }}
            >
              {/* Side Tassel Accent */}
              <div className="absolute right-2 top-[58%] w-2.5 h-8 rounded-full bg-gradient-to-b from-[#D4B684] to-[#9E7C48] shadow-md opacity-90" />
            </div>

            {/* Right Silk Curtain */}
            <div
              className="hero-side-curtain hero-right-curtain absolute top-0 right-0 w-[54%] h-full silk-pleats border-l-4 border-dotted border-[#C5A87A]"
              style={{
                transformOrigin: 'top right',
                transform: curtainsParted
                  ? 'translateX(104%) translateY(-4%) skewX(9deg) scaleY(1.02)'
                  : 'translateX(0%) skewX(0deg)',
                transition: 'transform 1.45s cubic-bezier(0.65, 0, 0.25, 1)'
              }}
            >
              {/* Side Tassel Accent */}
              <div className="absolute left-2 top-[58%] w-2.5 h-8 rounded-full bg-gradient-to-b from-[#D4B684] to-[#9E7C48] shadow-md opacity-90" />
            </div>
          </div>

          {/* Three Scalloped Pearl-Beaded Silk Valances Anchored Across Top */}
          <div className="hero-valance absolute top-0 left-0 w-full z-40 pointer-events-none">
            <svg viewBox="0 0 430 118" className="w-full h-auto block drop-shadow-[0_6px_10px_rgba(85,65,38,0.18)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="valanceSilk" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D7BC92" />
                  <stop offset="55%" stopColor="#F2E4CE" />
                  <stop offset="100%" stopColor="#D3B588" />
                </linearGradient>
              </defs>
              <path d="M0,0 L146,0 C130,52 94,88 54,94 C26,98 10,95 0,89 Z" fill="url(#valanceSilk)" />
              <path d="M134,0 L296,0 C280,62 248,96 215,96 C182,96 150,62 134,0 Z" fill="url(#valanceSilk)" />
              <path d="M284,0 L430,0 L430,89 C420,95 404,98 376,94 C336,88 300,52 284,0 Z" fill="url(#valanceSilk)" />
              {/* Shimmering Pearl-Beaded Gold Trim */}
              <path d="M0,89 C10,95 26,98 54,94 C94,88 130,52 146,0" fill="none" stroke="#C5A87A" strokeWidth="3.5" strokeDasharray="1 6" strokeLinecap="round" />
              <path d="M134,0 C150,62 182,96 215,96 C248,96 280,62 296,0" fill="none" stroke="#C5A87A" strokeWidth="3.5" strokeDasharray="1 6" strokeLinecap="round" />
              <path d="M284,0 C300,52 336,88 376,94 C404,98 420,95 430,89" fill="none" stroke="#C5A87A" strokeWidth="3.5" strokeDasharray="1 6" strokeLinecap="round" />
            </svg>
          </div>

          {/* STAGE 3: Staggered Hero Calligraphy Typography */}
          <div className={`hero-copy relative z-20 w-full flex flex-col items-center text-center px-6 pt-24 pb-1 ${lang === 'en' ? 'sr-only' : ''}`}>
            <p className="hero-invocation font-cinzel text-[13px] tracking-wide text-[#8B6D43] mb-2">{t.invocation}</p>
            <div
              className={`transition-all duration-700 ${heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: '0ms' }}
            >
              <Heart className="w-3.5 h-3.5 fill-[#2C241B] text-[#2C241B] mx-auto mb-1.5" />
            </div>

            <p
              className={`hero-header text-[18px] tracking-wide text-[#2C241B] transition-all duration-700 ${
                heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '140ms' }}
            >
              {t.gettingMarried}
            </p>
            <p className="hero-family-line font-cinzel text-[10px] uppercase tracking-[0.18em] text-[#6B5E4F] mt-1">
              {t.familyLine}
            </p>
            <HeartDivider className="my-4" />

            {/* Bride */}
            <div
              className={`mt-2 transition-all duration-700 ${
                heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '280ms' }}
            >
              <h1 className="hero-name font-script text-[58px] leading-[1.02] text-[#2C241B] font-normal">{t.brideName}</h1>
              <p className="hero-details italic text-[14px] text-[#5F564A] leading-snug mt-0.5">
                {t.brideDetails[0]}
                <br />
                &amp;
                <br />
                {t.brideDetails[1]}
              </p>
            </div>

            {/* Ampersand */}
            <div
              className={`italic text-[26px] text-[#8B6D43] my-0.5 leading-none transition-all duration-700 ${
                heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '420ms' }}
            >
              &amp;
            </div>

            {/* Groom */}
            <div
              className={`transition-all duration-700 ${
                heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '560ms' }}
            >
              <h2 className="hero-name font-script text-[58px] leading-[1.02] text-[#2C241B] font-normal">{t.groomName}</h2>
              <p className="hero-details italic text-[14px] text-[#5F564A] leading-snug mt-0.5">
                {t.groomDetails[0]}
                <br />
                &amp;
                <br />
                {t.groomDetails[1]}
              </p>
            </div>
          </div>

          <div
            className={`hero-botanical-engraving transition-opacity duration-1000 ${
              heroRevealed ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
            style={{ transitionDelay: '680ms' }}
          >
            <svg viewBox="0 0 430 230" preserveAspectRatio="xMidYMax meet">
              <g fill="none" stroke="#88734F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1">
                <path d="M215 228 C174 188 130 153 65 142 C39 138 19 126 7 103" />
                <path d="M215 228 C256 188 300 153 365 142 C391 138 411 126 423 103" />
                <path d="M105 162 C99 130 101 105 115 83 M143 187 C143 155 151 131 169 111 M325 162 C331 130 329 105 315 83 M287 187 C287 155 279 131 261 111" />
                <path d="M111 111 C87 105 75 88 78 71 C100 76 114 91 111 111 Z M117 86 C119 63 134 49 152 48 C150 68 137 83 117 86 Z" />
                <path d="M166 140 C143 132 134 114 140 97 C161 104 172 120 166 140 Z M170 115 C175 93 192 82 210 84 C204 103 190 116 170 115 Z" />
                <path d="M319 111 C343 105 355 88 352 71 C330 76 316 91 319 111 Z M313 86 C311 63 296 49 278 48 C280 68 293 83 313 86 Z" />
                <path d="M264 140 C287 132 296 114 290 97 C269 104 258 120 264 140 Z M260 115 C255 93 238 82 220 84 C226 103 240 116 260 115 Z" />
              </g>
            </svg>
          </div>

          {/* Classical European Garden Courtyard Illustration (Bottom 38%) */}
          <div
            className={`hero-garden-art relative z-20 w-full mt-auto transition-all duration-1000 ${
              heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '680ms' }}
          >
            <svg viewBox="0 0 430 235" className="hero-garden-illustration w-full h-auto block">
              <defs>
                <linearGradient id="stoneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#EFE6D8" />
                  <stop offset="100%" stopColor="#C9BBA3" />
                </linearGradient>
                <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#77A39E" />
                  <stop offset="50%" stopColor="#B8D9D5" />
                  <stop offset="100%" stopColor="#77A39E" />
                </linearGradient>
              </defs>

              {/* Cypress Trees */}
              <path d="M16,235 L31,58 L46,235 Z" fill="#3B4D36" />
              <path d="M44,235 L58,92 L72,235 Z" fill="#4D6146" />
              <path d="M384,235 L399,58 L414,235 Z" fill="#3B4D36" />
              <path d="M358,235 L372,92 L386,235 Z" fill="#4D6146" />

              {/* Stone Balustrades & Urns */}
              <rect x="40" y="160" width="98" height="32" fill="url(#stoneGrad)" opacity="0.92" />
              <rect x="292" y="160" width="98" height="32" fill="url(#stoneGrad)" opacity="0.92" />
              <path d="M74,160 L98,160 L92,138 L80,138 Z" fill="#DDD2BF" />
              <path d="M332,160 L356,160 L350,138 L338,138 Z" fill="#DDD2BF" />

              {/* Garden Hedges */}
              <ellipse cx="62" cy="208" rx="72" ry="34" fill="#5D6E52" opacity="0.9" />
              <ellipse cx="368" cy="208" rx="72" ry="34" fill="#5D6E52" opacity="0.9" />

              {/* Tiered Stone Water Fountain with Animated Arcs & Ripples */}
              <path d="M215,104 C202,80 185,88 181,120" fill="none" stroke="#B8D9D5" strokeWidth="1.8" strokeDasharray="3 3" className="animate-arc" />
              <path d="M215,104 C228,80 245,88 249,120" fill="none" stroke="#B8D9D5" strokeWidth="1.8" strokeDasharray="3 3" className="animate-arc" />
              <circle cx="215" cy="100" r="4" fill="#E0D5C2" />

              <path d="M178,121 Q215,138 252,121 Z" fill="url(#stoneGrad)" stroke="#B5A78F" strokeWidth="1" />
              <rect x="208" y="129" width="14" height="33" fill="#D2C5AF" />

              <ellipse cx="215" cy="168" rx="78" ry="16" fill="url(#waterGrad)" />
              <ellipse cx="215" cy="168" rx="50" ry="8" fill="none" stroke="#FFFFFF" strokeWidth="1.1" className="animate-ripple" />
              <path d="M134,168 C134,194 296,194 296,168 L290,196 C290,212 140,212 140,196 Z" fill="url(#stoneGrad)" stroke="#B5A78F" strokeWidth="1.2" />
              <rect x="126" y="206" width="178" height="12" rx="4" fill="#D4C8B2" />

              {/* Blush Pink & Cream Garden Roses */}
              <g>
                <circle cx="86" cy="129" r="11" fill="#E8C5BC" />
                <circle cx="76" cy="135" r="9" fill="#F9F1E4" />
                <circle cx="96" cy="135" r="9" fill="#F3E5CE" />
                <circle cx="46" cy="186" r="14" fill="#F6EBDA" stroke="#D9C5A7" strokeWidth="1" />
                <circle cx="72" cy="197" r="12" fill="#E6C3BA" stroke="#CFA99E" strokeWidth="1" />
                <circle cx="98" cy="205" r="11" fill="#FAF2E6" />
              </g>
              <g>
                <circle cx="344" cy="129" r="11" fill="#E8C5BC" />
                <circle cx="334" cy="135" r="9" fill="#F9F1E4" />
                <circle cx="354" cy="135" r="9" fill="#F3E5CE" />
                <circle cx="384" cy="186" r="14" fill="#F6EBDA" stroke="#D9C5A7" strokeWidth="1" />
                <circle cx="358" cy="197" r="12" fill="#E6C3BA" stroke="#CFA99E" strokeWidth="1" />
                <circle cx="332" cy="205" r="11" fill="#FAF2E6" />
              </g>
            </svg>

            {/* Bouncing SCROLL Indicator */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
              <span className="font-cinzel text-[9px] uppercase tracking-[0.26em] text-[#2C241B] bg-[#F4EDE1]/80 px-2.5 py-0.5 rounded-full">
                {t.scroll}
              </span>
              <ChevronDown className="w-4 h-4 text-[#3E4F38] mt-0.5" />
            </div>
          </div>
        </section>

        {/* ====================================================================
            MAIN SCROLLABLE INVITATION SECTIONS
            ==================================================================== */}
        <main className="px-6 pb-28 space-y-16">

          {/* 1. WELCOME BLESSING SECTION */}
          <RevealSection className="pt-10 text-center">
            <HeartDivider className="mb-6" />
            <p className="font-cinzel text-[11px] tracking-wide text-[#8B6D43]">{t.invocation}</p>
            <p className="font-cinzel text-[9px] uppercase tracking-[0.18em] text-[#6B5E4F] mt-2">
              {t.familyLine}
            </p>
            <p className="italic text-[19px] leading-relaxed text-[#3E352B] px-2">
              {t.blessing} <span className="text-[#3E4F38]">♥</span>
            </p>
            <HeartDivider className="mt-6" />
          </RevealSection>

          {/* 2. INTERACTIVE SCRATCH-TO-REVEAL HEART */}
          <RevealSection className="text-center">
            <h3 className="font-script text-[44px] text-[#2C241B] leading-tight transition-all duration-500">
              {scratchRevealed ? t.scratchRevealedHeading : t.scratchHeading}
            </h3>
            <p
              className={`font-cinzel text-[10px] uppercase tracking-[0.18em] text-[#6B5E4F] mt-1 mb-6 transition-opacity duration-500 ${
                scratchRevealed ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {t.scratchSub}
            </p>

            {/* Heart Scratch Canvas */}
            <div className="relative w-[248px] h-[228px] mx-auto select-none">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <svg viewBox="0 0 248 228" className="absolute inset-0 w-full h-full pointer-events-none">
                  <path
                    d="M124,212 C124,212 20,148 20,76 C20,38 50,14 82,14 C103,14 118,26 124,40 C130,26 145,14 166,14 C198,14 228,38 228,76 C228,148 124,212 124,212 Z"
                    fill="#FAF6EE"
                    stroke="#C5A87A"
                    strokeWidth="1.6"
                  />
                </svg>
                <div className="relative z-0 -mt-3">
                  <p className="font-script text-[22px] text-[#6F7D60] leading-none mb-1">{t.youreInvited}</p>
                  <p className="font-cinzel font-semibold text-[13.5px] tracking-[0.06em] text-[#2C241B]">
                    {t.weddingDate}
                  </p>
                  <p className="italic text-[15px] text-[#5F564A] mt-0.5">{t.weddingDay}</p>
                  <p className="font-cinzel text-[11px] tracking-[0.16em] text-[#8B6D43] mt-0.5">{t.weddingTime}</p>
                </div>
              </div>

              <canvas
                ref={scratchCanvasRef}
                width={248}
                height={228}
                onPointerDown={(e) => {
                  isScratchingRef.current = true;
                  handleScratchMove(e);
                }}
                onPointerMove={handleScratchMove}
                onPointerUp={() => { isScratchingRef.current = false; }}
                onPointerLeave={() => { isScratchingRef.current = false; }}
                className={`absolute inset-0 w-[248px] h-[228px] z-10 cursor-crosshair touch-none transition-opacity duration-700 ${
                  scratchRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />
            </div>

            {/* Accessibility Fallback Link */}
            {!scratchRevealed && (
              <button
                type="button"
                onClick={completeScratch}
                className="mt-3 font-cinzel text-[10px] uppercase tracking-[0.15em] text-[#6B5E4F] underline underline-offset-4 hover:text-[#3E4F38] transition"
              >
                {t.autoReveal}
              </button>
            )}

            {/* SAVE THE DATE Pill Button */}
            <div className="mt-6">
              <button
                type="button"
                onClick={handleDownloadICS}
                className={`inline-flex items-center gap-2.5 px-7 py-3 rounded-full font-cinzel text-[11px] font-semibold tracking-[0.16em] uppercase shadow-md transition-all duration-500 active:scale-95 ${
                  scratchRevealed
                    ? 'bg-[#3E4F38] text-[#FAF6EE] ring-4 ring-[#6F7D60]/30 scale-105'
                    : 'bg-[#3E4F38]/80 text-[#FAF6EE]/90 hover:bg-[#3E4F38]'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>{t.saveTheDate}</span>
              </button>
            </div>
          </RevealSection>

          {/* 3. OUR STORY CARDS */}
          <RevealSection>
            <div className="text-center mb-5">
              <h3 className="font-script text-[42px] text-[#2C241B]">Our Story</h3>
            </div>
            <div
              className="relative overflow-hidden rounded-2xl shadow-lg border border-[#C5A87A]/40"
              onTouchStart={(e: TouchEvent<HTMLDivElement>) => { touchStartXRef.current = e.touches[0].clientX; }}
              onTouchEnd={(e: TouchEvent<HTMLDivElement>) => {
                if (touchStartXRef.current === null) return;
                const diff = touchStartXRef.current - e.changedTouches[0].clientX;
                if (diff > 40) setSlideIdx((prev) => (prev + 1) % STORY_CARDS.length);
                if (diff < -40) setSlideIdx((prev) => (prev - 1 + STORY_CARDS.length) % STORY_CARDS.length);
                touchStartXRef.current = null;
              }}
            >
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(${isRtl ? slideIdx * 100 : -slideIdx * 100}%)` }}
              >
                {STORY_CARDS.map((slide) => (
                  <div
                    key={slide.id}
                    className={`floral-slide w-full shrink-0 h-[230px] bg-gradient-to-br ${slide.bg} relative flex flex-col justify-end p-5 overflow-hidden`}
                  >
                    {/* Artistic Editorial Floral SVG Backdrop */}
                    <svg viewBox="0 0 360 220" className="floral-editorial-art absolute inset-0 w-full h-full opacity-55 pointer-events-none">
                      <circle cx="290" cy="60" r="65" fill={slide.rose} opacity="0.5" />
                      <circle cx="250" cy="80" r="42" fill="#FAF6EE" opacity="0.65" />
                      <path d="M40,220 C80,140 160,120 260,40" stroke={slide.accent} strokeWidth="2" fill="none" opacity="0.6" />
                      <path d="M220,220 C240,160 280,120 330,70" stroke={slide.accent} strokeWidth="1.5" fill="none" opacity="0.5" />
                      <ellipse cx="140" cy="110" rx="18" ry="8" transform="rotate(-32 140 110)" fill={slide.accent} opacity="0.35" />
                      <ellipse cx="185" cy="82" rx="20" ry="9" transform="rotate(24 185 82)" fill={slide.accent} opacity="0.35" />
                    </svg>
                    <div className="floral-slide-caption relative z-10 bg-[#FAF6EE]/80 backdrop-blur-xs rounded-xl px-4 py-2.5 border border-[#C5A87A]/35">
                      <p className="font-script text-[26px] text-[#2C241B] leading-none">{slide.title}</p>
                      <p className="font-cinzel text-[9.5px] uppercase tracking-[0.16em] text-[#5F564A] mt-1">
                        {slide.subtitle}
                      </p>
                      {slide.dateStamp && (
                        <p className="font-cinzel text-[9px] tracking-[0.14em] text-[#8B6D43] mt-1.5">
                          {slide.dateStamp}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Prev / Next Arrows */}
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => setSlideIdx((prev) => (prev - 1 + STORY_CARDS.length) % STORY_CARDS.length)}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/75 backdrop-blur-xs flex items-center justify-center text-[#2C241B] shadow-md hover:bg-white transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % STORY_CARDS.length)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/75 backdrop-blur-xs flex items-center justify-center text-[#2C241B] shadow-md hover:bg-white transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Dot Indicators */}
            <div className="flex items-center justify-center gap-2 mt-3.5">
              {STORY_CARDS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === slideIdx ? 'w-6 bg-[#3E4F38]' : 'w-2 bg-[#C5A87A]/60'
                  }`}
                />
              ))}
            </div>
          </RevealSection>

          {/* 4. COUNTING DOWN TO FOREVER */}
          <RevealSection className="text-center">
            <h3 className="font-script text-[40px] text-[#2C241B] mb-5">{t.countdownTitle}</h3>
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { val: countdown.d, label: t.days },
                { val: countdown.h, label: t.hours },
                { val: countdown.m, label: t.minutes },
                { val: countdown.s, label: t.seconds }
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#FAF6EE] border border-[#C5A87A]/50 rounded-xl py-3.5 px-1 shadow-[0_6px_14px_rgba(44,36,27,0.08)]"
                >
                  <div className="font-semibold text-[28px] leading-none text-[#2C241B]">{item.val}</div>
                  <div className="font-cinzel text-[8.5px] tracking-[0.12em] uppercase text-[#6B5E4F] mt-1.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          {/* 5. PROGRAM TIMELINE */}
          <RevealSection>
            <div className="text-center mb-7">
              <Clock className="w-6 h-6 mx-auto text-[#8B6D43] mb-2" />
              <h3 className="font-script text-[42px] text-[#2C241B]">{t.timelineTitle}</h3>
            </div>

            <div className={`relative ${isRtl ? 'pr-7 border-r-2 mr-3' : 'pl-7 border-l-2 ml-3'} border-[#C5A87A]/70 space-y-7`}>
              {WEDDING_FESTIVITIES.map((ev) => (
                <div key={ev.title} className="relative">
                  <span
                    className={`absolute top-1.5 w-3.5 h-3.5 rounded-full bg-[#3E4F38] ring-4 ring-[#C5A87A]/40 ${
                      isRtl ? '-right-[35px]' : '-left-[35px]'
                    }`}
                  />
                  <h4 className="font-semibold text-[21px] text-[#2C241B]">{ev.title}</h4>
                  <p className="font-cinzel text-[10.5px] tracking-[0.12em] text-[#8B6D43] mt-0.5">{ev.time}</p>
                  <p className="text-[15px] text-[#5F564A] mt-1">{ev.venue}</p>
                  <p className="italic text-[15px] text-[#5F564A] mt-0.5">{ev.dressCode}</p>
                  <div className="flex items-center gap-2 mt-2" aria-label={`Dress palette: ${ev.palette.join(', ')}`}>
                    {ev.palette.map((color) => (
                      <span
                        key={color}
                        title={color}
                        className="w-5 h-5 rounded-full border border-[#8B6D43]/35 shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <span className="font-cinzel text-[9px] tracking-wide text-[#6B5E4F]">
                      {ev.palette.join(' · ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          {/* 6. VENUE & INTERACTIVE MAP */}
          <RevealSection className="text-center">
            <MapPin className="w-6 h-6 mx-auto text-[#3E4F38] mb-2" />
            <h3 className="font-script text-[42px] text-[#2C241B]">{t.venueTitle}</h3>
            <p className="font-semibold text-[22px] text-[#2C241B] mt-1">{t.venueName}</p>
            <p className="italic text-[16.5px] text-[#5F564A] mb-5">{t.venueCity}</p>

            {/* Embedded Sattva Lawns Map Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-[#C5A87A]/50 shadow-md h-[210px] bg-[#E5DFD2]">
              <iframe
                title="Sattva Lawns, Bhubaneswar map"
                src="https://maps.google.com/maps?q=Sattva+Lawns+Bhubaneswar+Odisha&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs text-[#2C241B] font-cinzel text-[9.5px] tracking-wider shadow-sm hover:bg-white transition"
              >
                <span>{t.openInMaps}</span>
                <ExternalLink className="w-3 h-3 text-[#3E4F38]" />
              </a>
            </div>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3E4F38] text-[#FAF6EE] font-cinzel text-[10.5px] font-semibold tracking-[0.15em] uppercase shadow-md hover:bg-[#2F3E2A] transition active:scale-95"
            >
              <span>{t.viewGoogleMaps}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </RevealSection>

          {/* 7. RSVP FORM */}
          <RevealSection>
            <div className="text-center mb-6">
              <Mail className="w-6 h-6 mx-auto text-[#3E4F38] mb-2" />
              <h3 className="font-script text-[44px] text-[#2C241B]">{t.rsvpTitle}</h3>
            </div>

            {!rsvpSubmitted ? (
              <form
                onSubmit={handleRsvpSubmit}
                className="bg-[#FAF6EE] border border-[#C5A87A]/45 rounded-2xl p-6 shadow-sm space-y-4"
              >
                <div>
                  <label className="block font-cinzel text-[10px] uppercase tracking-[0.14em] text-[#5F564A] mb-1.5">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={rsvpData.name}
                    onChange={(e) => setRsvpData({ ...rsvpData, name: e.target.value })}
                    placeholder={t.fullNamePh}
                    className="w-full rounded-xl bg-white/80 border border-[#C5A87A]/45 px-3.5 py-2.5 text-[16px] text-[#2C241B] outline-none focus:border-[#3E4F38] focus:ring-2 focus:ring-[#3E4F38]/15 transition"
                  />
                </div>

                <div>
                  <label className="block font-cinzel text-[10px] uppercase tracking-[0.14em] text-[#5F564A] mb-1.5">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={rsvpData.email}
                    onChange={(e) => setRsvpData({ ...rsvpData, email: e.target.value })}
                    placeholder={t.emailPh}
                    className="w-full rounded-xl bg-white/80 border border-[#C5A87A]/45 px-3.5 py-2.5 text-[16px] text-[#2C241B] outline-none focus:border-[#3E4F38] focus:ring-2 focus:ring-[#3E4F38]/15 transition"
                  />
                </div>

                <div>
                  <label className="block font-cinzel text-[10px] uppercase tracking-[0.14em] text-[#5F564A] mb-1.5">
                    {t.attending}
                  </label>
                  <select
                    required
                    value={rsvpData.attending}
                    onChange={(e) => setRsvpData({ ...rsvpData, attending: e.target.value })}
                    className="w-full rounded-xl bg-white/80 border border-[#C5A87A]/45 px-3.5 py-2.5 text-[16px] text-[#2C241B] outline-none focus:border-[#3E4F38] focus:ring-2 focus:ring-[#3E4F38]/15 transition"
                  >
                    <option value="">{t.selectOption}</option>
                    <option value="yes">{t.accepts}</option>
                    <option value="no">{t.declines}</option>
                  </select>
                </div>

                {rsvpData.attending === 'yes' && (
                  <div>
                    <label className="block font-cinzel text-[10px] uppercase tracking-[0.14em] text-[#5F564A] mb-1.5">
                      {t.guestCount}
                    </label>
                    <select
                      value={rsvpData.guests}
                      onChange={(e) => setRsvpData({ ...rsvpData, guests: e.target.value })}
                      className="w-full rounded-xl bg-white/80 border border-[#C5A87A]/45 px-3.5 py-2.5 text-[16px] text-[#2C241B] outline-none focus:border-[#3E4F38] focus:ring-2 focus:ring-[#3E4F38]/15 transition"
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block font-cinzel text-[10px] uppercase tracking-[0.14em] text-[#5F564A] mb-1.5">
                    {t.yourMessage}
                  </label>
                  <textarea
                    rows={3}
                    value={rsvpData.message}
                    onChange={(e) => setRsvpData({ ...rsvpData, message: e.target.value })}
                    placeholder={t.messagePh}
                    className="w-full rounded-xl bg-white/80 border border-[#C5A87A]/45 px-3.5 py-2.5 text-[16px] text-[#2C241B] outline-none focus:border-[#3E4F38] focus:ring-2 focus:ring-[#3E4F38]/15 transition resize-none"
                  />
                </div>

                {rsvpError && <p className="text-xs text-red-700 text-center">{rsvpError}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#3E4F38] text-[#FAF6EE] font-cinzel text-[11px] font-semibold tracking-[0.18em] uppercase shadow-md hover:bg-[#2F3E2A] transition active:scale-95 mt-2"
                >
                  {t.submitRsvp}
                </button>
              </form>
            ) : (
              <div className="bg-[#FAF6EE] border border-[#C5A87A]/55 rounded-2xl p-7 text-center shadow-sm">
                <Heart className="w-7 h-7 fill-[#3E4F38] text-[#3E4F38] mx-auto mb-2" />
                <h4 className="font-script text-[40px] text-[#2C241B] leading-tight">
                  {t.rsvpThanks} {rsvpData.name}
                </h4>
                <p className="italic text-[17.5px] text-[#5F564A] mt-2 leading-relaxed">
                  {rsvpData.attending === 'yes' ? t.rsvpAcceptMsg : t.rsvpDeclineMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpSubmitted(false)}
                  className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8B6D43]/50 text-[#2C241B] font-cinzel text-[10px] tracking-[0.14em] uppercase hover:bg-[#EFE6D5] transition"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t.editResponse}</span>
                </button>
              </div>
            )}

            <footer className="text-center mt-14 pt-6 border-t border-[#C5A87A]/30">
              <p className="font-script text-[32px] text-[#3E4F38]">
                {t.brideName} &amp; {t.groomName}
              </p>
              <p className="font-cinzel text-[10px] uppercase tracking-[0.22em] text-[#6B5E4F] mt-1">
                {t.weddingDate} &middot; {t.venueCity}
              </p>
              <p className="italic text-[17px] text-[#5F564A] mt-5">{t.closingMessage}</p>
              <p className="font-script text-[25px] text-[#3E4F38] mt-2">{t.hostSignoff}</p>
              <p className="font-cinzel text-[12px] tracking-[0.16em] text-[#8B6D43] mt-3">{t.weddingHashtag}</p>
            </footer>
          </RevealSection>
        </main>
      </div>
    </div>
  );
}