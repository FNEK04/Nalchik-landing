import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Mountain,
  Utensils,
  ArrowRight,
  ArrowUpRight,
  Check,
  Star,
  Menu,
  X,
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  Play,
  Share2,
  MessageCircle,
  BadgeCheck,
  Quote,
  Plus,
  Minus,
  Droplets,
  Trees,
  HeartPulse,
} from "lucide-react";
import { cn } from "./utils/cn";

function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============ Navbar ============ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#showcase", label: "Направления" },
    { href: "#features", label: "Почему мы" },
    { href: "#journeys", label: "Маршруты" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#faq", label: "Вопросы" },
  ];

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-sm transition-all duration-500",
            scrolled ? "paper-soft px-5 py-3 shadow-sm" : "px-2 py-2"
          )}
        >
          <a href="#" className="flex items-center gap-3 group">
            <div className="h-10 w-10 border border-[#2f4a3a] bg-[#1e3328] flex items-center justify-center">
              <Mountain className="h-5 w-5 text-[#f4f0e8]" strokeWidth={1.6} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[22px] font-semibold tracking-[0.04em] text-[#1a1814]">
                NALCHIK
              </span>
              <span className="text-[10px] uppercase tracking-[0.32em] text-[#6b6458] mt-0.5">
                travel club
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative px-4 py-2 text-[15px] text-[#3d3830] hover:text-[#1e3328] transition-colors group"
              >
                {l.label}
                <span className="absolute left-1/2 -translate-x-1/2 bottom-1 h-px w-0 bg-[#2f4a3a] group-hover:w-8 transition-all duration-500" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+78004567890"
              className="hidden md:flex items-center gap-2 text-[15px] text-[#3d3830] hover:text-[#1e3328] transition-colors"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              8 800 456-78-90
            </a>
            <a
              href="#journeys"
              className="btn-primary hidden md:inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-[14px]"
            >
              Забронировать
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <button
              aria-label="Меню"
              onClick={() => setOpen(!open)}
              className="lg:hidden h-10 w-10 grid place-items-center border border-[#b8ab93] bg-[#faf7f0] text-[#1a1814]"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden paper-soft rounded-sm mt-2 p-4 flex flex-col gap-1"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 text-[#1a1814] hover:bg-[#ebe4d6] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#journeys"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm"
              >
                Забронировать <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* ============ Hero ============ */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-end overflow-hidden pt-28 pb-16 md:pb-24">
      <motion.div style={{ y, scale, opacity }} className="absolute inset-0">
        <img
          src="/images/hero-mountains.jpg"
          alt="Эльбрус и горы Кабардино-Балкарии"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 hero-veil" />
      </motion.div>

      <div className="absolute inset-0 grid-bg-light opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="ornament mb-6"
            >
              Сезон 2026 · 18 мест
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-medium text-[48px] leading-[0.92] sm:text-[68px] md:text-[86px] lg:text-[96px] tracking-[-0.02em] text-[#1a1814]"
            >
              Нальчик.
              <br />
              <span className="italic text-[#2f4a3a]">Столица здоровья</span>
              <br />
              у подножия Эльбруса.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-7 max-w-xl text-[17px] md:text-[19px] text-[#3d3830] leading-relaxed"
            >
              Авторские путешествия в самый зелёный город Кавказа. Минеральные источники,
              Голубые озёра, Эльбрус и кабардинское гостеприимство — отдых, после которого
              возвращаются снова.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a href="#journeys" className="btn-primary inline-flex items-center justify-center gap-2 rounded-sm px-8 py-4 text-[15px]">
                Выбрать маршрут
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#showcase"
                className="btn-ghost inline-flex items-center justify-center gap-2 rounded-sm px-8 py-4 text-[15px]"
              >
                <Play className="h-4 w-4" strokeWidth={1.5} />
                Смотреть направления
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="paper-card p-6 relative">
              <div className="flex items-center justify-between border-b border-[#d4c9b4] pb-4">
                <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458]">Сейчас в Нальчике</div>
                <div className="text-[11px] text-[#2f4a3a] flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2f4a3a] animate-pulse-soft" />
                  live
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div>
                  <div className="font-display text-3xl text-[#1a1814]">+18°</div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#6b6458] mt-1">в городе</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-[#1a1814]">−5°</div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#6b6458] mt-1">на Эльбрусе</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-[#8b6b3d]">ясно</div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#6b6458] mt-1">видимость</div>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-[#d4c9b4] flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["ЕК", "АМ", "ИВ", "СК"].map((ini) => (
                    <div
                      key={ini}
                      className="h-8 w-8 border border-[#f4f0e8] bg-[#1e3328] flex items-center justify-center text-[10px] tracking-wide text-[#f4f0e8]"
                    >
                      {ini}
                    </div>
                  ))}
                </div>
                <div className="text-[13px] text-[#3d3830]">
                  <div className="font-medium text-[#1a1814]">16 групп</div>
                  <div>подтверждены на лето</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center gap-6 overflow-hidden border-t border-[#d4c9b4]/80 pt-6">
          <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458] whitespace-nowrap">
            О нас писали
          </div>
          <div className="flex-1 overflow-hidden relative">
            <div className="flex gap-12 animate-marquee whitespace-nowrap">
              {[...Array(2)].flatMap((_, i) => (
                <div key={i} className="flex gap-12">
                  {["Вокруг Света", "Афиша", "РБК Стиль", "Forbes Travel", "Коммерсантъ", "NatGeo Россия"].map((n) => (
                    <span key={n} className="font-display text-2xl text-[#9a9183] hover:text-[#2f4a3a] transition-colors">
                      {n}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Social Proof ============ */
function SocialProof() {
  const stats = [
    { value: "9 400+", label: "гостей", sub: "отдохнули с нами" },
    { value: "4.96", label: "средний рейтинг", sub: "из 5 на 3 100+ отзывов" },
    { value: "8 лет", label: "на рынке", sub: "с 2018 года" },
    { value: "12", label: "SPA-программ", sub: "на термальных водах" },
  ];

  return (
    <section className="relative py-20 md:py-24 border-y border-[#d4c9b4] bg-[#ebe4d6]/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
              >
                <div className="font-display text-4xl md:text-5xl text-[#1a1814] tracking-tight">
                  {s.value}
                </div>
                <div className="mt-2 text-[15px] text-[#1a1814]">{s.label}</div>
                <div className="text-[13px] text-[#6b6458] mt-1">{s.sub}</div>
                <div className="mt-4 h-px w-16 bg-[#b8ab93]" />
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ Features ============ */
function Features() {
  const items = [
    {
      icon: HeartPulse,
      title: "Термальное здоровье",
      text: "Минеральные воды Нальчика, грязелечение, SPA-ритуалы и программы восстановления от сертифицированных курортов.",
      tag: "I",
    },
    {
      icon: Mountain,
      title: "Эльбрус рядом",
      text: "Всего 1,5 часа до подножия Эльбруса. Канатная дорога, ледники, панорамы на 5 642 м — без тяжёлой акклиматизации.",
      tag: "II",
    },
    {
      icon: Droplets,
      title: "Голубые озёра",
      text: "Карстовые озёра с водой ультрамаринового цвета. Купание, джиппинг и пикники у скал — локации вне массовых маршрутов.",
      tag: "III",
    },
    {
      icon: Trees,
      title: "Самый зелёный город",
      text: "Атажукинский сад, Долина Нарзанов, парки и аллеи. Нальчик — город-сад у подножия Главного Кавказского хребта.",
      tag: "IV",
    },
    {
      icon: Utensils,
      title: "Кавказская кухня",
      text: "Хычины, шашлык на углях, айран, мёд из высокогорья. Ужины в частных домах и гастро-ужины с шефами региона.",
      tag: "V",
    },
    {
      icon: BadgeCheck,
      title: "Местные гиды",
      text: "Проводники-кабардинцы и балкарцы. Они покажут Нальчик и Кабардино-Балкарию так, как не напишет путеводитель.",
      tag: "VI",
    },
  ];

  return (
    <section id="features" className="relative py-24 md:py-36">
      <div className="absolute inset-0 noise-light opacity-70 pointer-events-none" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 relative">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="ornament mb-5 justify-start">
                <span className="!mx-0">Почему мы</span>
              </div>
              <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-[#1a1814] leading-[0.95]">
                Шесть причин<br />
                выбрать <span className="italic text-[#2f4a3a]">Нальчик</span>.
              </h2>
            </div>
            <p className="text-[#3d3830] max-w-md text-[17px] leading-relaxed">
              Мы соединяем wellness, горы и культуру. Каждый тур — баланс восстановления,
              приключений и гастрономии в самом тёплом городе Северного Кавказа.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#d4c9b4] border border-[#d4c9b4]">
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="bg-[#f4f0e8] p-8 group hover:bg-[#faf7f0] transition-colors duration-500"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="h-12 w-12 border border-[#b8ab93] bg-[#faf7f0] flex items-center justify-center group-hover:border-[#2f4a3a] group-hover:bg-[#1e3328] transition-all duration-500">
                  <f.icon className="h-5 w-5 text-[#2f4a3a] group-hover:text-[#f4f0e8] transition-colors" strokeWidth={1.5} />
                </div>
                <span className="font-display text-xl text-[#9a9183] tracking-widest">{f.tag}</span>
              </div>
              <h3 className="font-display text-2xl text-[#1a1814] mb-3">{f.title}</h3>
              <p className="text-[15px] text-[#3d3830] leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Showcase ============ */
function Showcase() {
  const [active, setActive] = useState(0);
  const places = [
    {
      img: "/images/hero-mountains.jpg",
      tag: "Горы",
      name: "Эльбрус",
      city: "Эльбрусский район",
      time: "2 дня в маршруте",
      desc: "Высшая точка Европы. Канатная дорога до «Мира» (3 500 м), прогулка по леднику, чай с видом на две вершины и закат, который запоминают навсегда.",
      stats: [{ k: "высота", v: "5 642 м" }, { k: "до подъёма", v: "1,5 ч" }, { k: "сезон", v: "май–окт" }],
    },
    {
      img: "/images/blue-lakes.jpg",
      tag: "Озёра",
      name: "Голубые озёра",
      city: "Черекский район",
      time: "1 день в маршруте",
      desc: "Пять карстовых озёр с водой цвета ультрамарина. Нижнее озеро — одно из самых глубоких в мире (258 м). Купание, джиппинг, смотровые площадки.",
      stats: [{ k: "глубина", v: "258 м" }, { k: "озёр", v: "5" }, { k: "вода", v: "+9° круглый год" }],
    },
    {
      img: "/images/nalchik-city.jpg",
      tag: "Город",
      name: "Нальчик & SPA",
      city: "Столица КБР",
      time: "ежедневно",
      desc: "Атажукинский сад, Долина Нарзанов, термальные источники и курортные SPA. Город-сад, где лечатся минеральными водами уже больше века.",
      stats: [{ k: "парки", v: "120 га" }, { k: "источники", v: "18+" }, { k: "курорт", v: "с 1928" }],
    },
  ];

  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % places.length), 5500);
    return () => clearInterval(id);
  }, [places.length]);

  const p = places[active];

  return (
    <section id="showcase" className="relative py-24 md:py-36 bg-[#ebe4d6]/35">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="ornament mb-5 justify-start">
              <span className="!mx-0">Направления</span>
            </div>
            <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-[#1a1814] leading-[0.95]">
              Маршруты вокруг<br />
              <span className="italic text-[#8b6b3d]">Нальчика.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-4 flex lg:flex-col gap-3">
            {places.map((pl, i) => (
              <button
                key={pl.name}
                onClick={() => setActive(i)}
                className={cn(
                  "text-left border p-5 transition-all duration-500 group bg-[#faf7f0]",
                  active === i
                    ? "border-[#2f4a3a] shadow-[inset_3px_0_0_#2f4a3a]"
                    : "border-[#d4c9b4] hover:border-[#b8ab93]"
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458]">{pl.tag}</div>
                    <div className={cn("font-display text-2xl mt-1 transition-colors", active === i ? "text-[#2f4a3a]" : "text-[#1a1814]")}>
                      {pl.name}
                    </div>
                    <div className="text-[13px] text-[#6b6458] mt-1 flex items-center gap-1.5">
                      <MapPin className="h-3 w-3" strokeWidth={1.5} />
                      {pl.city}
                    </div>
                  </div>
                  <div
                    className={cn(
                      "h-9 w-9 border grid place-items-center transition-all duration-500",
                      active === i ? "bg-[#1e3328] border-[#1e3328]" : "border-[#d4c9b4]"
                    )}
                  >
                    <ArrowUpRight className={cn("h-4 w-4 transition-all", active === i ? "text-[#f4f0e8] rotate-45" : "text-[#6b6458]")} strokeWidth={1.5} />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative frame aspect-[4/5] md:aspect-[16/11] overflow-hidden"
              >
                <img src={p.img} alt={p.name} className="absolute inset-[8px] h-[calc(100%-16px)] w-[calc(100%-16px)] object-cover" />
                <div className="absolute inset-[8px] bg-gradient-to-t from-[#1a1814]/85 via-[#1a1814]/20 to-transparent" />

                <div className="absolute top-8 left-8 paper-soft rounded-sm px-4 py-2 text-[12px] text-[#1a1814] flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#2f4a3a]" strokeWidth={1.5} />
                  {p.time}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                  <div className="flex items-end justify-between gap-6 flex-wrap">
                    <div>
                      <div className="text-[#c4a46a] text-[11px] uppercase tracking-[0.3em]">{p.tag}</div>
                      <h3 className="font-display text-4xl md:text-5xl text-white mt-2 tracking-tight">
                        {p.name}
                      </h3>
                      <p className="mt-4 max-w-xl text-white/80 text-[15px] md:text-[16px] leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-5 md:gap-8">
                      {p.stats.map((s) => (
                        <div key={s.k}>
                          <div className="font-display text-xl md:text-2xl text-white">{s.v}</div>
                          <div className="text-[10px] uppercase tracking-[0.2em] text-white/55 mt-1">{s.k}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex gap-2">
              {places.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-[2px] transition-all duration-500",
                    active === i ? "flex-[3] bg-[#2f4a3a]" : "flex-1 bg-[#d4c9b4]"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Benefits ============ */
function Benefits() {
  const benefits = [
    "Трансфер из аэропорта Минеральные Воды",
    "Размещение в SPA-отелях 4–5*",
    "Завтраки + 2 wellness-ужина",
    "Программа на термальных источниках",
    "Джип-туры к Эльбрусу и озёрам",
    "Гастро-экскурсии и хычины",
    "Медицинская страховка",
    "Concierge 24/7 на русском",
  ];

  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div>
              <div className="ornament mb-5 justify-start">
                <span className="!mx-0">Всё включено</span>
              </div>
              <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-[#1a1814] leading-[0.95]">
                Вы отдыхаете.<br />
                Мы думаем<br />
                <span className="italic text-[#2f4a3a]">обо всём</span>.
              </h2>
              <p className="mt-6 text-[#3d3830] max-w-lg text-[17px] leading-relaxed">
                Логистика, SPA-сеансы, питание, горные выезды — на нашей стороне.
                Вам остаётся вдыхать воздух Нальчика и смотреть на Эльбрус.
              </p>

              <div className="mt-10 grid sm:grid-cols-2 gap-2">
                {benefits.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.04 }}
                    className="flex items-start gap-3 p-3 border-b border-[#e2d8c4] sm:border-b-0 hover:bg-[#faf7f0] transition-colors"
                  >
                    <div className="mt-0.5 h-5 w-5 border border-[#2f4a3a] grid place-items-center flex-shrink-0">
                      <Check className="h-3 w-3 text-[#2f4a3a]" strokeWidth={2.5} />
                    </div>
                    <span className="text-[15px] text-[#1a1814]">{b}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="frame aspect-[3/4] overflow-hidden">
                    <img
                      src="/images/hero-mountains.jpg"
                      alt="Эльбрус"
                      className="h-full w-full object-cover animate-float-slow"
                    />
                  </div>
                  <div className="paper-card p-6">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458]">включено</div>
                    <div className="font-display text-3xl text-[#1a1814] mt-1">7 дней</div>
                    <div className="text-[13px] text-[#6b6458]">wellness + горы</div>
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="paper-card p-6">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-[#8b6b3d]">группа</div>
                    <div className="font-display text-3xl text-[#1a1814] mt-1">до 10</div>
                    <div className="text-[13px] text-[#6b6458]">человек</div>
                  </div>
                  <div className="frame aspect-[3/4] overflow-hidden">
                    <img
                      src="/images/blue-lakes.jpg"
                      alt="Голубые озёра"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute -bottom-6 -left-4 md:-left-8 paper-card p-4 animate-float"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-[#1e3328] grid place-items-center">
                    <Star className="h-4 w-4 text-[#c4a46a] fill-[#c4a46a]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[12px] text-[#6b6458]">4.96 / 5.00</div>
                    <div className="text-[15px] font-medium text-[#1a1814]">3 100+ отзывов</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============ Journeys (replaces pricing cards) ============ */
function Journeys() {
  const [active, setActive] = useState(1);

  const journeys = [
    {
      roman: "I",
      name: "Нальчик",
      subtitle: "Знакомство с городом-садом",
      duration: "5 дней · 4 ночи",
      season: "Круглый год",
      pace: "Спокойный",
      focus: "SPA · город · гастрономия",
      image: "/images/nalchik-city.jpg",
      narrative:
        "Мягкое погружение в ритм Нальчика: утренние прогулки по Атажукинскому саду, сеансы на термальных источниках, ужин с хычинами и вечер в Долине Нарзанов. Идеально для первого визита.",
      includes: [
        "SPA-отель 4* в центре",
        "2 сеанса на термальных источниках",
        "Атажукинский сад и Долина Нарзанов",
        "Гастро-экскурсия: хычины и мёд",
        "Завтраки и один кавказский ужин",
        "Медстраховка",
      ],
      note: "Подходит для семей и пар",
    },
    {
      roman: "II",
      name: "Эльбрус",
      subtitle: "Горы, озёра и восстановление",
      duration: "7 дней · 6 ночей",
      season: "Май — октябрь",
      pace: "Сбалансированный",
      focus: "Эльбрус · озёра · wellness",
      image: "/images/hero-mountains.jpg",
      narrative:
        "Наш главный маршрут. Канатка на Эльбрус, день у Голубых озёр, джиппинг по ущельям и SPA-вечера в Нальчике. Баланс приключения и спокойствия — то, за чем возвращаются.",
      includes: [
        "Нальчик + Голубые озёра + Эльбрус",
        "SPA-отель 4–5* и wellness-процедуры",
        "Канатная дорога до «Мира» (3 500 м)",
        "Джиппинг и пикник у озёр",
        "Завтраки, три ужина, гастро-дегустация",
        "Фотограф на один день · concierge 24/7",
      ],
      note: "Самый востребованный маршрут сезона",
      featured: true,
    },
    {
      roman: "III",
      name: "Wellness",
      subtitle: "Приватное восстановление",
      duration: "10 дней · 9 ночей",
      season: "По запросу",
      pace: "Неспешный",
      focus: "Персональный куратор · SPA · вертолёт",
      image: "/images/blue-lakes.jpg",
      narrative:
        "Закрытый формат для тех, кто ценит тишину и внимание. Персональный wellness-куратор, бутик-отель с термальным комплексом, вертолётный облёт Эльбруса и ужин в частном доме.",
      includes: [
        "Все локации + закрытые SPA-ритуалы",
        "Бутик-отель 5* с термальным комплексом",
        "Персональный гид и wellness-куратор",
        "Индивидуальная программа восстановления",
        "Вертолётный облёт Эльбруса",
        "Трансфер бизнес-классом из Минвод",
      ],
      note: "Группа до 4 человек · по приглашению",
    },
  ];

  const j = journeys[active];

  return (
    <section id="journeys" className="relative py-24 md:py-36 bg-[#faf7f0]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-6">
            <div className="max-w-2xl">
              <div className="ornament mb-5 justify-start">
                <span className="!mx-0">Маршруты 2026</span>
              </div>
              <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-[#1a1814] leading-[0.95]">
                Три пути<br />
                <span className="italic text-[#2f4a3a]">в Кавказ.</span>
              </h2>
            </div>
            <p className="text-[#3d3830] max-w-md text-[17px] leading-relaxed">
              Без прайс-листов и «тарифных сеток». Выбираете характер путешествия —
              детали, состав и стоимость обсуждаем лично.
            </p>
          </div>
        </Reveal>

        {/* Editorial journey index */}
        <div className="mt-12">
          {journeys.map((item, i) => (
            <motion.button
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              onClick={() => setActive(i)}
              className={cn(
                "journey-row w-full text-left py-7 md:py-9 px-1 md:px-4 grid grid-cols-12 gap-4 items-center",
                active === i && "bg-[#1e3328]/[0.04]"
              )}
            >
              <div className="col-span-2 md:col-span-1">
                <span className={cn(
                  "journey-index text-3xl md:text-4xl transition-colors",
                  active === i ? "text-[#2f4a3a]" : "text-[#9a9183]"
                )}>
                  {item.roman}
                </span>
              </div>
              <div className="col-span-8 md:col-span-4">
                <div className="flex items-center gap-3">
                  <h3 className={cn(
                    "font-display text-3xl md:text-4xl transition-colors",
                    active === i ? "text-[#1a1814]" : "text-[#3d3830]"
                  )}>
                    {item.name}
                  </h3>
                  {item.featured && (
                    <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] border border-[#8b6b3d] text-[#8b6b3d] px-2 py-1">
                      избранный
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[14px] md:text-[15px] text-[#6b6458] italic">{item.subtitle}</p>
              </div>
              <div className="hidden md:block md:col-span-3 text-[14px] text-[#3d3830]">
                {item.duration}
              </div>
              <div className="hidden md:block md:col-span-3 text-[14px] text-[#6b6458]">
                {item.focus}
              </div>
              <div className="col-span-2 md:col-span-1 flex justify-end">
                <ArrowRight
                  className={cn(
                    "journey-arrow h-5 w-5",
                    active === i ? "text-[#2f4a3a]" : "text-[#9a9183]"
                  )}
                  strokeWidth={1.5}
                />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Expanded journey detail — magazine spread */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 border border-[#d4c9b4] bg-[#f4f0e8]"
          >
            <div className="grid lg:grid-cols-12">
              {/* Image */}
              <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[520px]">
                <img
                  src={j.image}
                  alt={j.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1814]/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-[#c4a46a]">{j.season}</div>
                  <div className="font-display text-3xl text-white mt-1">{j.duration}</div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 p-7 md:p-10 lg:p-12 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.3em] text-[#6b6458]">
                      Маршрут {j.roman}
                    </div>
                    <h3 className="font-display text-4xl md:text-5xl text-[#1a1814] mt-2">
                      {j.name}
                    </h3>
                    <p className="italic text-[#2f4a3a] text-[18px] mt-1">{j.subtitle}</p>
                  </div>
                  {j.featured && (
                    <div className="hidden sm:block text-[10px] uppercase tracking-[0.22em] bg-[#1e3328] text-[#f4f0e8] px-3 py-2">
                      избранный
                    </div>
                  )}
                </div>

                <p className="mt-6 text-[17px] text-[#3d3830] leading-relaxed max-w-xl">
                  {j.narrative}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#d4c9b4] py-5">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[#6b6458]">Темп</div>
                    <div className="mt-1 text-[15px] text-[#1a1814]">{j.pace}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[#6b6458]">Фокус</div>
                    <div className="mt-1 text-[15px] text-[#1a1814]">{j.focus.split(" · ")[0]}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[#6b6458]">Сезон</div>
                    <div className="mt-1 text-[15px] text-[#1a1814]">{j.season}</div>
                  </div>
                </div>

                <div className="mt-7">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458] mb-4">
                    В программе
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {j.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-[15px] text-[#1a1814]">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[#2f4a3a] flex-shrink-0" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
                  <p className="text-[14px] italic text-[#6b6458]">{j.note}</p>
                  <a
                    href="#contact"
                    className="btn-primary inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-[14px] whitespace-nowrap"
                  >
                    Запросить программу
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center text-[13px] text-[#6b6458]">
          Стоимость формируется индивидуально · возможна рассрочка · предоплата возвращаема за 14 дней
        </div>
      </div>
    </section>
  );
}

/* ============ Testimonials ============ */
function Testimonials() {
  const reviews = [
    {
      name: "Елена Карпова",
      role: "Москва · SPA-тур в июне",
      text: "Нальчик — это другое измерение. Утром термальные источники, днём Голубые озёра, вечером хычины и вид на Эльбрус. Вернулась отдохнувшей, как после месяца отпуска.",
      rating: 5,
    },
    {
      name: "Андрей Морозов",
      role: "Санкт-Петербург · тур «Эльбрус»",
      text: "Канатка, ледник, чай на 3 500 м — эмоции, которые не передать. Организация на высшем уровне: от трансфера из Минвод до прощального ужина в Долине Нарзанов.",
      rating: 5,
    },
    {
      name: "Светлана и Игорь",
      role: "Казань · семейный wellness",
      text: "Ехали с подростками — все в восторге. Дети на джиппинге, мы — в SPA. Город очень зелёный и спокойный. Теперь Нальчик — наша ежегодная традиция.",
      rating: 5,
    },
    {
      name: "Марина Белова",
      role: "Екатеринбург · соло-тур",
      text: "Как девушка одна — чувствовала себя в полной безопасности. Гиды — душа. Особенно запомнился ужин в кабардинской семье: танцы, тосты, настоящий Кавказ.",
      rating: 5,
    },
    {
      name: "Кирилл Орлов",
      role: "Новосибирск · фототур",
      text: "Снимал Эльбрус на рассвете и Голубые озёра в полдень. Свет, цвет, атмосфера — кадры как из National Geographic. Команда знает каждую точку.",
      rating: 5,
    },
    {
      name: "Ольга Никитина",
      role: "Нижний Новгород · wellness-week",
      text: "После сезона выгорания — это было спасение. Минеральные процедуры, воздух, тишина парков. Concierge даже нашёл мне лучшего массажиста в городе.",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <div>
              <div className="ornament mb-5 justify-start">
                <span className="!mx-0">Отзывы гостей</span>
              </div>
              <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-[#1a1814] leading-[0.95] max-w-2xl">
                3 100 историй.<br />
                <span className="italic text-[#8b6b3d]">Один Нальчик.</span>
              </h2>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <div className="font-display text-5xl text-[#1a1814]">4.96</div>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#8b6b3d] text-[#8b6b3d]" strokeWidth={1.5} />
                  ))}
                </div>
              </div>
              <div className="h-14 w-px bg-[#d4c9b4]" />
              <div className="text-[14px] text-[#6b6458]">
                <div className="font-medium text-[#1a1814]">Яндекс.Путешествия</div>
                <div>3 128 проверенных отзывов</div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.06 }}
              className="paper-card p-7 relative group hover:-translate-y-0.5 transition-all duration-500"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-[#e2d8c4]" strokeWidth={1} />
              <div className="flex gap-1 mb-5">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-[#8b6b3d] text-[#8b6b3d]" strokeWidth={1.5} />
                ))}
              </div>
              <p className="text-[#1a1814] leading-relaxed text-[16px]">{r.text}</p>
              <div className="mt-6 pt-5 border-t border-[#e2d8c4] flex items-center gap-3">
                <div className="h-10 w-10 bg-[#1e3328] grid place-items-center text-[11px] tracking-wide text-[#f4f0e8]">
                  {r.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="text-[15px] font-medium text-[#1a1814]">{r.name}</div>
                  <div className="text-[13px] text-[#6b6458]">{r.role}</div>
                </div>
                <div className="ml-auto">
                  <BadgeCheck className="h-4 w-4 text-[#2f4a3a]" strokeWidth={1.5} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    {
      q: "Когда лучше ехать в Нальчик?",
      a: "Сезон wellness — круглый год. Лучшее время для Эльбруса и Голубых озёр — май–октябрь. Зимой особенно приятны термальные источники и SPA: воздух чистый, горы в снегу, мало туристов.",
    },
    {
      q: "Как добраться?",
      a: "Ближайший аэропорт — Минеральные Воды (около 1,5–2 часов). Есть рейсы из Москвы, СПб, Казани, Екатеринбурга. Мы встречаем в аэропорту и везём на комфортабельном трансфере. Также можно прилететь в Нальчик (ограниченное расписание).",
    },
    {
      q: "Нужна ли специальная подготовка для Эльбруса?",
      a: "Нет. Наш маршрут — канатная дорога до станции «Мир» (3 500 м) и прогулка по оборудованным тропам. Альпинизм и высотные восхождения не входят. Подходит гостям любого возраста с базовой формой.",
    },
    {
      q: "Можно ли с детьми?",
      a: "Да. Семейные программы адаптированы: мягкий темп, детское меню, SPA-зоны для семей. Дети до 6 лет — бесплатно, от 6 до 12 — 50% от стоимости взрослого места.",
    },
    {
      q: "Что с питанием?",
      a: "Завтраки в отеле + кавказские ужины в маршруте. Учтём вегетарианство, безглютеновое меню и другие ограничения — предупредите при бронировании. Хычины, айран, мёд и шашлык — must-try.",
    },
    {
      q: "Что если придётся отменить поездку?",
      a: "Полный возврат за 14 дней до старта, 50% — за 7 дней. При болезни — бесплатный перенос даты в течение года. Мы гибко относимся к жизненным обстоятельствам.",
    },
  ];

  return (
    <section id="faq" className="relative py-24 md:py-36 bg-[#ebe4d6]/40">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <div className="text-center mb-14">
            <div className="ornament mb-5">
              <span>Частые вопросы</span>
            </div>
            <h2 className="font-display font-medium text-4xl md:text-6xl tracking-tight text-[#1a1814] leading-[0.95]">
              Всё, что вы хотели<br />
              <span className="italic text-[#8b6b3d]">спросить.</span>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-0 border-t border-[#d4c9b4]">
          {faqs.map((f, i) => (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.04 }}
              className="border-b border-[#d4c9b4]"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-6 text-left group"
              >
                <span className="font-display text-xl md:text-2xl text-[#1a1814] group-hover:text-[#2f4a3a] transition-colors">
                  {f.q}
                </span>
                <div
                  className={cn(
                    "h-9 w-9 border grid place-items-center flex-shrink-0 transition-all duration-500",
                    open === i ? "bg-[#1e3328] border-[#1e3328]" : "border-[#b8ab93]"
                  )}
                >
                  {open === i ? (
                    <Minus className="h-4 w-4 text-[#f4f0e8]" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-4 w-4 text-[#3d3830]" strokeWidth={1.5} />
                  )}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 text-[#3d3830] leading-relaxed text-[16px] max-w-2xl">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Final CTA ============ */
function CTA() {
  return (
    <section id="contact" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden border border-[#d4c9b4] bg-[#1e3328]">
          <div className="absolute inset-0">
            <img src="/images/nalchik-city.jpg" alt="" className="h-full w-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-[#1e3328]/85" />
          </div>
          <div className="absolute inset-0 grid-bg-light opacity-20" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center p-8 md:p-14 lg:p-16">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#c4a46a] mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c4a46a] animate-pulse-soft" />
                  Осталось 18 мест в сезоне 2026
                </div>
                <h2 className="font-display font-medium text-4xl md:text-6xl lg:text-7xl tracking-tight text-[#f4f0e8] leading-[0.95]">
                  Ваш Нальчик<br />
                  <span className="italic text-[#c4a46a]">ждёт вас.</span>
                </h2>
                <p className="mt-6 text-[#e2d8c4] text-[17px] max-w-lg leading-relaxed">
                  Оставьте заявку — менеджер подберёт программу, даты и ответит на все вопросы за 15 минут.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <div className="flex -space-x-2">
                    {["ЕК", "АМ", "СИ", "МБ", "КО"].map((ini) => (
                      <div
                        key={ini}
                        className="h-10 w-10 border border-[#1e3328] bg-[#f4f0e8] flex items-center justify-center text-[10px] tracking-wide text-[#1e3328]"
                      >
                        {ini}
                      </div>
                    ))}
                  </div>
                  <div className="text-[14px] text-[#e2d8c4]">
                    <div className="font-medium text-[#f4f0e8]">+9 400 путешественников</div>
                    <div>уже открыли для себя Нальчик</div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Заявка принята! Менеджер свяжется с вами в течение 15 минут.");
                }}
                className="bg-[#f4f0e8] border border-[#d4c9b4] p-6 md:p-8"
              >
                <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458] mb-1">Быстрая заявка</div>
                <div className="font-display text-3xl text-[#1a1814]">Получить подбор маршрута</div>

                <div className="mt-6 space-y-3">
                  <input
                    required
                    type="text"
                    placeholder="Ваше имя"
                    className="w-full bg-white border border-[#d4c9b4] rounded-sm px-4 py-3.5 text-[#1a1814] placeholder:text-[#9a9183] focus:outline-none focus:border-[#2f4a3a] transition-all"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    className="w-full bg-white border border-[#d4c9b4] rounded-sm px-4 py-3.5 text-[#1a1814] placeholder:text-[#9a9183] focus:outline-none focus:border-[#2f4a3a] transition-all"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <select className="w-full bg-white border border-[#d4c9b4] rounded-sm px-4 py-3.5 text-[#1a1814] focus:outline-none focus:border-[#2f4a3a] transition-all appearance-none">
                      <option>Нальчик · 5 дней</option>
                      <option>Эльбрус · 7 дней</option>
                      <option>Wellness · 10 дней</option>
                    </select>
                    <select className="w-full bg-white border border-[#d4c9b4] rounded-sm px-4 py-3.5 text-[#1a1814] focus:outline-none focus:border-[#2f4a3a] transition-all appearance-none">
                      <option>Май 2026</option>
                      <option>Июнь 2026</option>
                      <option>Июль 2026</option>
                      <option>Август 2026</option>
                      <option>Сентябрь 2026</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full mt-5 inline-flex items-center justify-center gap-2 rounded-sm px-6 py-4 text-[15px]"
                >
                  Получить предложение
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <div className="mt-4 text-[12px] text-[#6b6458] text-center">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Footer ============ */
function Footer() {
  return (
    <footer className="relative border-t border-[#d4c9b4] pt-20 pb-10 bg-[#ebe4d6]/30">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-[#1e3328] flex items-center justify-center">
                <Mountain className="h-5 w-5 text-[#f4f0e8]" strokeWidth={1.6} />
              </div>
              <div>
                <div className="font-display text-xl tracking-[0.04em] text-[#1a1814]">NALCHIK</div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-[#6b6458]">travel club</div>
              </div>
            </div>
            <p className="mt-5 text-[15px] text-[#3d3830] leading-relaxed max-w-sm">
              Авторские туры по Нальчику и Кабардино-Балкарии. Wellness, Эльбрус, Голубые озёра.
              Лицензия РТО 031-МР-2018.
            </p>
            <div className="mt-6 flex gap-3">
              {[Share2, MessageCircle, Send].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 border border-[#b8ab93] grid place-items-center text-[#3d3830] hover:text-[#f4f0e8] hover:bg-[#1e3328] hover:border-[#1e3328] transition-all"
                >
                  <I className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458] mb-4">Маршруты</div>
            <ul className="space-y-3 text-[15px]">
              {["Нальчик · 5 дней", "Эльбрус · 7 дней", "Wellness · 10 дней", "Фототуры", "Семейные"].map((l) => (
                <li key={l}>
                  <a href="#journeys" className="text-[#3d3830] hover:text-[#1e3328] transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458] mb-4">О клубе</div>
            <ul className="space-y-3 text-[15px]">
              {["О нас", "Гиды", "Блог", "SPA-программы", "Партнёрам"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-[#3d3830] hover:text-[#1e3328] transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#6b6458] mb-4">Контакты</div>
            <ul className="space-y-3 text-[15px]">
              <li className="flex items-center gap-2.5 text-[#1a1814]">
                <Phone className="h-4 w-4 text-[#2f4a3a]" strokeWidth={1.5} />
                <a href="tel:+78004567890" className="hover:text-[#2f4a3a] transition-colors">8 800 456-78-90</a>
              </li>
              <li className="flex items-center gap-2.5 text-[#1a1814]">
                <Mail className="h-4 w-4 text-[#2f4a3a]" strokeWidth={1.5} />
                <a href="mailto:hello@nalchik.travel" className="hover:text-[#2f4a3a] transition-colors">hello@nalchik.travel</a>
              </li>
              <li className="flex items-start gap-2.5 text-[#1a1814]">
                <MapPin className="h-4 w-4 text-[#2f4a3a] mt-0.5" strokeWidth={1.5} />
                <span>г. Нальчик, пр. Ленина, 35<br />Офис в SPA-комплексе «Долина»</span>
              </li>
            </ul>

            <div className="mt-6 paper-card p-4 flex items-center gap-3">
              <div className="h-10 w-10 bg-[#1e3328] grid place-items-center flex-shrink-0">
                <Phone className="h-4 w-4 text-[#f4f0e8]" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[12px] text-[#6b6458]">Ежедневно, 9:00 — 22:00 МСК</div>
                <div className="text-[15px] font-medium text-[#1a1814]">Заказать звонок</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#d4c9b4] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[13px] text-[#6b6458]">
          <div>© 2026 Nalchik Travel Club. Все права защищены.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#1a1814] transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-[#1a1814] transition-colors">Оферта</a>
            <a href="#" className="hover:text-[#1a1814] transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============ Main App ============ */
export default function App() {
  return (
    <div className="relative min-h-screen bg-[#f4f0e8] text-[#1a1814] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Showcase />
        <Benefits />
        <Journeys />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />

      <a
        href="#journeys"
        className="md:hidden fixed bottom-5 left-5 right-5 btn-primary rounded-sm px-6 py-4 text-[14px] font-medium inline-flex items-center justify-center gap-2 z-40 shadow-xl"
      >
        Выбрать маршрут
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </a>
    </div>
  );
}
