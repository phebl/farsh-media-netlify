import React, { useEffect } from "react";

// === Branding ===
const LOGO_URL = "https://placehold.co/96x96/ef4444/ffffff?text=FM";

// Контакты — актуальные
const CONTACTS = {
  phone: "+7 921 926 38 47",
  phoneHref: "+79219263847",
  email: "sxysushi@yandex.ru",
  tgChannel: { label: "@farshmed", href: "https://t.me/farshmed" },
};

// Базовые услуги агентства (для карточек)
const CORE_SERVICES = [
  { name: "Соцсети", icon: "social" },
  { name: "Статьи и медиа", icon: "article" },
  { name: "Пресс‑релизы", icon: "press" },
  { name: "Видео", icon: "video" },
  { name: "Подкасты", icon: "podcast" },
  { name: "Email‑рассылки", icon: "email" },
  { name: "Лендинги", icon: "landing" },
  { name: "Редполитика / ToV", icon: "tone" },
  { name: "Инфографика", icon: "infograph" },
];

// Кейсы — с векторными заглушками (без Pinterest)
const CASES = [
  {
    client: "WebioMed (MedTech)",
    period: "09–12 2022",
    theme: "med",
    brief: "Полная контент‑стратегия под новые цели продвижения медицинских технологий: фокус на врачей‑кардиологов и терапевтов общей практики.",
    did: [
      "Исследование аудитории и позиционирование",
      "Редакционная политика и темы",
      "Контент‑план и каналы дистрибуции",
    ],
    kpi: ["Стратегия согласована, готовность к запуску"],
    link: "https://docs.google.com/document/d/1QhQ9DTJLmLis2x0C_8COQ1N5TP4lxNYxaeHdsjy90X4/edit",
  },
  {
    client: "Molinos (агентство)",
    period: "09.2022–11.2023",
    theme: "brand",
    brief: "Перезапуск контент‑системы после смены команды: вернуть голос бренда и ритм публикаций.",
    did: [
      "Смещение фокуса на Telegram и быстрый формат",
      "Посевы и работа с PR‑директором",
      "Поток блогов: 80% контента пишут сотрудники",
    ],
    kpi: ["Стабильный блог — еженедельно", "Активный Telegram — ежедневно"],
    link: "https://t.me/molinos_ru",
  },
  {
    client: "FISSURE STUDIO (киберспорт)",
    period: "11.2023–06.2024",
    theme: "esports",
    brief: "Построение SMM с нуля и масштабирование контента.",
    did: [
      "Команда из 3 человек",
      "SMM‑стратегия, рубрикатор, инфлюенсеры",
      "Аналитика и комьюнити‑менеджмент",
    ],
    kpi: ["10 конкурсов", "+13k YouTube", "пик 120 000 зрителей"],
    link: "https://t.me/fissure_pro_dota_2",
  },
  {
    client: "Battlepass (Gaming/Finargot)",
    period: "с 09.2024",
    theme: "gaming",
    brief: "Рост в высокой конкуренции без увеличения бюджета.",
    did: [
      "SMM‑стратегия и запуск сетки ассоциированных каналов",
      "Партнёрства, розыгрыши, управление командой",
    ],
    kpi: ["5 новых каналов за 2 мес", "+35k подписчиков", "конверсия 20%"],
  },
];

export default function Landing() {
  useEffect(() => { runSmokeTests(); }, []);

  return (
    <div className="relative min-h-screen bg-neutral-950 text-white selection:bg-red-500/30 selection:text-red-100">
      <BackgroundAesthetics />

      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 bg-white/5 p-6 backdrop-blur">
        <a href="#top" className="inline-flex items-center gap-3">
          <img src={LOGO_URL} alt="Фарш‑медиа" className="h-10 w-10 rounded-lg" />
          <div className="hidden sm:block">
            <div className="text-lg font-semibold">Фарш‑медиа</div>
            <div className="text-xs text-neutral-300">контент‑агентство</div>
          </div>
        </a>
        <nav className="hidden gap-6 text-sm text-neutral-200 md:flex">
          <a className="hover:text-white" href="#cases">Кейсы</a>
          <a className="hover:text-white" href="#services">Услуги</a>
          <a className="hover:text-white" href="#special">Спецуслуги</a>
          <a className="hover:text-white" href="#contacts">Контакты</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative mx-6 my-8 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl sm:mx-8 sm:p-12">
        <GridHeroArt />
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Фарш‑медиа</h1>
        <p className="mx-auto max-w-3xl text-base text-neutral-200 sm:text-lg">Креативные решения для брендов, медиа и гейминга · Аналитика × креатив · без воды</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href="#cases" className="rounded-xl bg-gradient-to-br from-red-500 to-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition hover:opacity-95 active:scale-[0.99]">Кейсы</a>
          <a href="#services" className="rounded-xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/15">Услуги</a>
        </div>
      </section>

      {/* Cases first */}
      <section id="cases" className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <h2 className="text-3xl font-bold sm:text-4xl">Кейсы</h2>
        <p className="mt-2 max-w-2xl text-neutral-300">Задача → что сделали → результат. Без воды.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article key={i} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <UniqueCaseArt theme={c.theme} />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
                <img src={LOGO_URL} alt="Фарш‑медиа" className="absolute left-4 top-4 h-8 w-8 opacity-90" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{c.client}</h3>
                  <span className="text-xs text-neutral-400">{c.period}</span>
                </div>
                <p className="mt-2 text-sm text-neutral-200">{c.brief}</p>
                <div className="mt-3 grid gap-2 text-xs text-neutral-200">
                  <div className="flex flex-wrap gap-2">
                    {c.did.map((x, idx) => (
                      <span key={idx} className="rounded-lg border border-white/10 bg-white/10 px-2.5 py-1 backdrop-blur-xl">{x}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {c.kpi.map((x, idx) => (
                      <span key={idx} className="rounded-lg border border-white/10 bg-red-500/10 px-2.5 py-1">{x}</span>
                    ))}
                  </div>
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noreferrer" className="mt-1 inline-flex w-max items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-neutral-200 transition hover:bg-white/10">Подробнее →</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <WaveDivider />

      {/* Services as cards */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <h2 className="text-3xl font-bold sm:text-4xl">Услуги агентства</h2>
        <p className="mt-2 max-w-2xl text-neutral-300">Стратегия, производство и дистрибуция контента под ваши задачи.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {CORE_SERVICES.map((s, i) => (<ServiceCard key={i} label={s.name} icon={s.icon} />))}
        </div>
      </section>

      <WaveDivider />

      {/* Special Services */}
      <section id="special" className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <h2 className="text-3xl font-bold sm:text-4xl">Спецуслуги</h2>
        <p className="mt-2 max-w-2xl text-neutral-300">Нетиповые задачи, где важны продюсирование, IP и кросс‑медийность.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <GlassCard title="Спецпроекты" bullets={["Медиапартнёрства, интеграции, лонгриды","Ивенты, челленджи, бренд‑рубрики","Бренд‑документы: манифест, tone of voice"]} />
          <GlassCard title="Проекты в гейминге" bullets={["Запуски/операторка сообществ (Discord/TG)","UGC‑механики, ивенты, инфлюенсеры","Лор‑тексты, сценарии, патчноуты"]} />
          <GlassCard title="Продюсирование видео и подкастов" bullets={["Концепция, сценарии, пакет графики","Рекординг/монтаж (удалённо) и дистрибуция","Календарь выпусков и промо"]} />
        </div>
      </section>

      <WaveDivider />

      {/* Contacts — крупнее, без личного TG */}
      <section id="contacts" className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Контакты</h2>
          <div className="mt-6 grid gap-6 text-neutral-200 sm:grid-cols-2">
            <ContactLine size="lg" icon={<PhoneIcon />} label="Телефон" value={CONTACTS.phone} href={`tel:${CONTACTS.phoneHref}`} />
            <ContactLine size="lg" icon={<MailIcon />} label="Email" value={CONTACTS.email} href={`mailto:${CONTACTS.email}`} />
            <ContactLine size="lg" icon={<TgIcon />} label="Telegram" value={CONTACTS.tgChannel.label} href={CONTACTS.tgChannel.href} />
          </div>
        </div>
        <GridFooterArt />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-8">
          <div className="inline-flex items-center gap-2 text-sm text-neutral-400">
            <img src={LOGO_URL} alt="Фарш‑медиа" className="h-5 w-5" /> © {new Date().getFullYear()} Фарш‑медиа. Все права защищены.
          </div>
          <div className="text-xs text-neutral-500">Сделано с любовью к хорошим текстам.</div>
        </div>
      </footer>
    </div>
  );
}

// === Smoke tests (dev) ===
function runSmokeTests() {
  try {
    if (!Array.isArray(CASES) || CASES.length < 1) console.warn("CASES is empty or not an array");

    const required = ["client", "period", "brief", "did", "kpi", "theme"];
    CASES.forEach((c, i) => {
      required.forEach((k) => { if (!(k in c)) console.warn(`Case #${i} missing key: ${k}`); });
      if (!Array.isArray(c.did)) console.warn(`Case #${i} did must be array`);
      if (!Array.isArray(c.kpi)) console.warn(`Case #${i} kpi must be array`);
    });

    const needed = ["phone", "phoneHref", "email", "tgChannel"];
    needed.forEach((k) => { if (!(k in CONTACTS)) console.warn("CONTACTS missing:", k); });

    // простая проверка phoneHref без RegExp, чтобы избежать экранирования в сборке
    let ph = CONTACTS.phoneHref || "";
    if (ph.startsWith("+")) ph = ph.slice(1);
    const digitsOnly = ph.split("").every((ch) => "0123456789".includes(ch));
    if (!(digitsOnly && ph.length >= 11)) console.warn("phoneHref should be digits (optionally starts with +) and have length >= 11");
  } catch (e) {
    console.warn("Smoke tests failed:", e);
  }
}

// === UI primitives ===
function GlassCard({ title, bullets }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-neutral-300">
        {bullets.map((b, i) => (<li key={i}>{b}</li>))}
      </ul>
    </div>
  );
}

function ContactLine({ icon, label, value, href, size = "md" }) {
  const Inner = (<span className="font-medium text-white/90">{value}</span>);
  const iconSize = size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const textSize = size === "lg" ? "text-base" : "text-sm";
  return (
    <div className={`flex items-center gap-4 ${textSize}`}>
      <span className={`inline-flex ${iconSize} items-center justify-center rounded-2xl bg-white/10`}>{icon}</span>
      <div>
        <div className="text-neutral-400">{label}</div>
        {href ? (
          <a href={href} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">{Inner}</a>
        ) : Inner}
      </div>
    </div>
  );
}

function ServiceCard({ label, icon }) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:bg-white/10">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-rose-600/20">
        <ServiceIcon kind={icon} />
      </div>
      <div className="font-medium">{label}</div>
    </div>
  );
}

// === Icons (inline SVG) ===
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.11a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16v16H4z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}
function TgIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

function ServiceIcon({ kind }) {
  const common = { stroke: "currentColor", strokeWidth: 2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      {kind === "social" && (
        <g {...common}>
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="8" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
        </g>
      )}
      {kind === "article" && (
        <g {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h6" />
        </g>
      )}
      {kind === "press" && (
        <g {...common}>
          <path d="M4 7h14v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" />
          <path d="M8 7V5a2 2 0 0 1 2-2h6v4" />
        </g>
      )}
      {kind === "video" && (
        <g {...common}>
          <rect x="3" y="6" width="14" height="12" rx="2" />
          <path d="M17 10l4-2v8l-4-2z" />
        </g>
      )}
      {kind === "podcast" && (
        <g {...common}>
          <circle cx="12" cy="10" r="3" />
          <path d="M8 21v-4a4 4 0 0 1 8 0v4" />
        </g>
      )}
      {kind === "email" && (
        <g {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 8l9 6 9-6" />
        </g>
      )}
      {kind === "landing" && (
        <g {...common}>
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="M8 9h8M8 13h6" />
        </g>
      )}
      {kind === "tone" && (
        <g {...common}>
          <path d="M5 19c5-8 9-8 14 0" />
          <path d="M7 7h10" />
        </g>
      )}
      {kind === "infograph" && (
        <g {...common}>
          <path d="M5 19V9" />
          <path d="M12 19V5" />
          <path d="M19 19v-7" />
        </g>
      )}
    </svg>
  );
}

// === Aesthetics ===
function BackgroundAesthetics() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-red-500/20 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-rose-600/20 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-red-400/10 blur-3xl" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="white" fillOpacity="0.06">
              <animate attributeName="opacity" values="0.06;0.03;0.06" dur="3s" repeatCount="indefinite" />
            </circle>
          </pattern>
          <linearGradient id="wave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
        <g stroke="url(#wave)" fill="none" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
          <path d="M0 120 C 60 90, 120 150, 180 120 S 300 150, 420 120 S 540 150, 660 120 S 780 150, 900 120 S 1020 150, 1140 120" strokeDasharray="4 6">
            <animate attributeName="stroke-dashoffset" from="0" to="-300" dur="5s" repeatCount="indefinite" />
          </path>
          <path d="M0 200 C 70 170, 140 230, 210 200 S 350 230, 490 200 S 630 230, 770 200 S 910 230, 1050 200" strokeDasharray="4 6">
            <animate attributeName="stroke-dashoffset" from="0" to="-360" dur="6s" repeatCount="indefinite" />
          </path>
          <path d="M0 280 C 50 250, 100 310, 150 280 S 250 310, 350 280 S 450 310, 550 280 S 650 310, 750 280" strokeDasharray="3 5">
            <animate attributeName="stroke-dashoffset" from="0" to="-240" dur="4.5s" repeatCount="indefinite" />
          </path>
        </g>
      </svg>
    </div>
  );
}

function WaveDivider() {
  return (
    <div className="relative mx-8 my-2 h-10 sm:mx-12">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <path d="M0 40 C 60 10, 120 70, 180 40 S 300 70, 420 40 S 540 10, 660 40 S 780 70, 900 40 S 1020 10, 1140 40 S 1200 70, 1320 40" fill="none" stroke="url(#wd)" strokeWidth="2" opacity="0.7">
          <animate attributeName="stroke-dashoffset" from="0" to="-500" dur="5s" repeatCount="indefinite" />
          <animate attributeName="stroke-dasharray" values="4 7; 7 10; 4 7" dur="7s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}

// Векторные заглушки в кейсах
function UniqueCaseArt({ theme }) {
  const paletteByTheme = {
    med: ["#ef4444", "#fb7185"],
    brand: ["#ef4444", "#fb7185"],
    esports: ["#ef4444", "#fb7185"],
    gaming: ["#ef4444", "#fb7185"],
  };
  const palette = paletteByTheme[theme] || ["#ef4444", "#fb7185"];
  return (
    <svg className="h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`grad-${theme}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette[0]} />
          <stop offset="100%" stopColor={palette[1]} />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#grad-${theme})`} opacity="0.25" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={`g-${i}`} d={`M ${i * 50} 0 L ${i * 50 - 100} 500`} stroke="white" opacity="0.06" />
      ))}
      {theme === "med" && (
        <g fill="none" stroke="white" opacity="0.4" strokeWidth="2">
          <circle cx="620" cy="120" r="40" />
          <path d="M600 120 H640 M620 100 V140" />
        </g>
      )}
      {theme === "brand" && (
        <g fill="none" stroke="white" opacity="0.4" strokeWidth="2">
          <rect x="560" y="80" width="120" height="60" rx="8" />
          <path d="M560 110 H680" />
        </g>
      )}
      {theme === "esports" && (
        <g fill="none" stroke="white" opacity="0.4" strokeWidth="2">
          <rect x="560" y="80" width="120" height="80" rx="12" />
          <circle cx="620" cy="120" r="14" />
        </g>
      )}
      {theme === "gaming" && (
        <g fill="none" stroke="white" opacity="0.4" strokeWidth="2">
          <path d="M560 120 h120" />
          <path d="M600 100 v40 M640 110 v20" />
        </g>
      )}
    </svg>
  );
}

function GridHeroArt() {
  return (
    <svg viewBox="0 0 220 140" className="pointer-events-none absolute -right-6 -top-6 hidden h-40 w-64 opacity-80 sm:block" aria-hidden>
      <defs>
        <linearGradient id="gridStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <g opacity="0.9" stroke="url(#gridStroke)" strokeWidth="0.6" fill="none">
        {Array.from({ length: 18 }).map((_, i) => (
          <path key={`v-${i}`} d={`M ${10 + i * 10} 0 L ${-20 + i * 10} 140`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={`h-${i}`} d={`M 0 ${10 + i * 10} L 220 ${-20 + i * 10}`} />
        ))}
      </g>
    </svg>
  );
}

function GridFooterArt() {
  return (
    <svg viewBox="0 0 220 80" className="pointer-events-none mx-auto mt-8 block h-24 w-64 opacity-70" aria-hidden>
      <defs>
        <linearGradient id="gridStroke2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <g opacity="0.8" stroke="url(#gridStroke2)" strokeWidth="0.6" fill="none">
        {Array.from({ length: 22 }).map((_, i) => (
          <path key={`v2-${i}`} d={`M ${5 + i * 10} 0 L ${-15 + i * 10} 80`} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={`h2-${i}`} d={`M 0 ${8 + i * 8} L 220 ${-12 + i * 8}`} />
        ))}
      </g>
    </svg>
  );
}
