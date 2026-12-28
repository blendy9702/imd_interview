"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FlowerSketch, Scribble, Spark, StarBurst } from "./Doodles";
import { Keyring } from "./Keyring";
import { Logo } from "./Logo";

type Step = 0 | 1 | 2 | 3 | 4;

type Answers = {
  status: string;
  statusOther: string;
  lifestyle: string;
  occasion: string;
  occasionNote: string;
  influence: string;
  mbti: string;
  identity: string;
  principle: string;
};

const emptyAnswers: Answers = {
  status: "",
  statusOther: "",
  lifestyle: "",
  occasion: "",
  occasionNote: "",
  influence: "",
  mbti: "",
  identity: "",
  principle: "",
};

const statusOptions = [
  { id: "student", label: "대학생", hint: "캠퍼스와 수업 사이의 옷차림" },
  { id: "worker", label: "직장인", hint: "일과 퇴근 후의 옷차림" },
  { id: "other", label: "기타", hint: "직접 적어 주세요" },
];

const lifestyleOptions = [
  { id: "campus", label: "캠퍼스" },
  { id: "office", label: "오피스 거리" },
  { id: "neighborhood", label: "동네 골목" },
  { id: "online", label: "온라인" },
];

const occasionOptions = [
  { id: "work", label: "학교 또는 직장", hint: "매일 마주하는 사람들 앞에서" },
  { id: "date", label: "데이트", hint: "조금 더 오래 기억되고 싶은 날" },
  { id: "friends", label: "친구와의 약속", hint: "편안함과 멋 사이" },
  { id: "outing", label: "여행 및 나들이", hint: "평소보다 한 걸음 더" },
  { id: "event", label: "특별한 행사 및 모임", hint: "그날의 장면을 위한 옷" },
];

const influenceOptions = [
  { id: "yes", label: "분명히 영향을 준다", hint: "성격이 옷의 결을 정한다" },
  {
    id: "somewhat",
    label: "어느 정도는 영향을 준다",
    hint: "상황에 따라 조금씩 드러난다",
  },
  { id: "no", label: "크게 영향을 주지 않는다", hint: "옷은 옷, 나는 나" },
  {
    id: "unknown",
    label: "생각해 본 적 없다",
    hint: "지금 처음 물어보는 질문",
  },
];

const mbtiTypes = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP",
  "모름",
];

function filled(value: string) {
  return value.trim().length > 0;
}

const chapters = [
  { index: "01", title: "기본 정보", en: "WHO" },
  { index: "02", title: "패션 취향", en: "LOOK" },
  { index: "03", title: "성향과 자기표현", en: "SELF" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const pageVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.55, ease },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -36 : 36,
    opacity: 0,
    transition: { duration: 0.32, ease },
  }),
};

function labelOf(options: { id: string; label: string }[], id: string) {
  return options.find((option) => option.id === id)?.label ?? "";
}

export function InterviewStudio() {
  const [step, setStep] = useState<Step>(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [ticket, setTicket] = useState("");

  function update<K extends keyof Answers>(key: K, value: Answers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function go(next: Step) {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  const canLeaveStatus =
    answers.status !== "" &&
    answers.lifestyle !== "" &&
    (answers.status !== "other" || filled(answers.statusOther));
  const canLeaveOccasion =
    answers.occasion !== "" && filled(answers.occasionNote);
  const canLeaveIdentity =
    answers.influence !== "" &&
    answers.mbti !== "" &&
    filled(answers.identity) &&
    filled(answers.principle);

  function finish() {
    const code = `IMD-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setTicket(code);
    go(4);
  }

  function restart() {
    setAnswers(emptyAnswers);
    setTicket("");
    go(0);
  }

  useIosViewportFix();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh text-ink">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          {step === 0 && (
            <motion.div
              key="intro"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <Intro onStart={() => go(1)} />
            </motion.div>
          )}

          {step > 0 && step < 4 && (
            <motion.div
              key="interview"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <InterviewShell
                step={step as 1 | 2 | 3}
                onBack={() => go((step - 1) as Step)}
                onNext={() => {
                  if (step === 3) finish();
                  else go((step + 1) as Step);
                }}
                canNext={
                  step === 1
                    ? canLeaveStatus
                    : step === 2
                      ? canLeaveOccasion
                      : canLeaveIdentity
                }
                nextLabel={step === 3 ? "인터뷰 마치기" : "다음"}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.section
                    key={step}
                    custom={direction}
                    variants={pageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full"
                  >
                    {step === 1 && (
                      <StatusQuestion answers={answers} update={update} />
                    )}
                    {step === 2 && (
                      <OccasionQuestion answers={answers} update={update} />
                    )}
                    {step === 3 && (
                      <IdentityQuestion answers={answers} update={update} />
                    )}
                  </motion.section>
                </AnimatePresence>
              </InterviewShell>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="done"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <Done answers={answers} ticket={ticket} onRestart={restart} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function useIosViewportFix() {
  useEffect(() => {
    const root = document.documentElement;
    const viewport = window.visualViewport;

    const sync = () => {
      if (!viewport) return;
      const keyboard = Math.max(
        0,
        window.innerHeight - viewport.height - viewport.offsetTop,
      );
      root.style.setProperty("--keyboard-inset", `${keyboard}px`);
    };

    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches("input, textarea")) return;
      window.setTimeout(() => {
        target.scrollIntoView({ block: "center", inline: "nearest" });
      }, 320);
    };

    sync();
    viewport?.addEventListener("resize", sync);
    viewport?.addEventListener("scroll", sync);
    document.addEventListener("focusin", onFocus);
    return () => {
      viewport?.removeEventListener("resize", sync);
      viewport?.removeEventListener("scroll", sync);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      <StarBurst className="pointer-events-none absolute top-24 right-6 h-10 w-10 text-ink/70 sm:right-16 sm:h-14 sm:w-14" />
      <Spark className="pointer-events-none absolute top-40 left-4 h-7 w-7 text-ink/50 sm:left-10" />
      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-3">
          <Logo className="h-11 w-auto sm:h-14" preload />
          <div className="leading-none">
            <p className="font-display text-[1.85rem] leading-none sm:text-3xl">
              IMD STUDIO
            </p>
            <p className="mt-1 font-sans text-sm text-olive sm:text-base">
              Street Interview
            </p>
          </div>
        </div>
        <p className="font-display text-lg text-olive sm:text-xl">Issue 01</p>
      </header>

      <section className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pb-36 pt-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 lg:pb-16 lg:pt-14">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 font-display text-xl text-signal sm:text-2xl"
          >
            A fashion magazine in progress
          </motion.p>

          <h1 className="font-sans text-[2.55rem] font-semibold leading-[1.22] sm:text-6xl lg:text-[4.6rem]">
            <Reveal delay={0.08}>거리에 선 옷차림을</Reveal>
            <Reveal delay={0.18}>
              한 권의 <span className="text-signal">잡지</span>로.
            </Reveal>
            <Scribble className="mt-3 h-6 w-28 text-ink/70" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease }}
            className="mt-6 max-w-xl text-[15px] leading-7 text-ink/80 sm:text-lg sm:leading-8"
          >
            IMD Studio는 스타일뿐만 아니라 자기표현 방식도 함께 기록합니다.
            스타일에는 무의식적인 선택과 개인의 이야기가 합쳐져 외면과 내면의
            스타일을 담습니다.
          </motion.p>

          <motion.ol
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.08, delayChildren: 0.38 },
              },
            }}
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            {[
              [
                "01",
                "목적",
                "유행의 정답이 아니라, 실제로 입고 다니는 취향을 기록합니다.",
              ],
              [
                "02",
                "취지",
                "옷이 하루와 성격을 어떻게 말하는지 잡지 문장으로 남깁니다.",
              ],
              [
                "03",
                "참여",
                "세 가지 질문이면 충분합니다. 약 3분이면 끝납니다.",
              ],
            ].map(([num, title, copy]) => (
              <motion.li
                key={num}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease },
                  },
                }}
                className="border-t border-ink/20 pt-3"
              >
                <p className="font-mono text-[11px] tracking-[0.2em] text-olive">
                  {num}
                </p>
                <p className="mt-2 font-sans text-2xl font-semibold">{title}</p>
                <p className="mt-1 text-sm leading-6 text-ink/70">{copy}</p>
              </motion.li>
            ))}
          </motion.ol>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
            className="mt-8 hidden lg:block"
          >
            <StartButton onStart={onStart} />
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 28, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative overflow-hidden border border-ink bg-paper/75 text-ink"
        >
          <FlowerSketch className="pointer-events-none absolute top-4 right-4 h-14 w-14 text-ink/70" />
          <div className="flex items-center justify-between px-5 pt-5 font-mono text-[10px] uppercase tracking-[0.28em] text-olive">
            <span>Cover story</span>
            <span>Street issue</span>
          </div>
          <div className="relative flex h-56 items-center justify-center gap-4 px-4 sm:h-64">
            <Logo className="relative h-40 w-auto sm:h-48" preload />
            <div className="relative text-ink">
              <Keyring compact />
            </div>
          </div>
          <div className="border-t border-ink/20 px-5 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-signal">
              Gift with interview
            </p>
            <h2 className="mt-2 font-sans text-[1.85rem] font-semibold leading-snug sm:text-3xl">
              참여해 주시면
              <br />
              IMD STUDIO 키링을 드립니다.
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">
              인터뷰를 마친 뒤 완료 화면을 보여 주시면, 현장에서 오리지널 키링을
              받으실 수 있습니다.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex h-9 items-center border border-ink/30 px-3 font-mono text-[11px] tracking-[0.18em]">
                KEYRING
              </span>
              <span className="text-sm text-ink/70">인터뷰 참여자 전원</span>
            </div>
          </div>
        </motion.aside>
      </section>

      <div className="overflow-hidden border-y border-ink py-3 text-ink">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap font-display text-[1.85rem]">
          {Array.from({ length: 2 }).map((_, copy) => (
            <div key={copy} className="flex gap-8 pr-8">
              {[
                "Street look",
                "Everyday taste",
                "Self expression",
                "IMD STUDIO",
                "On the street",
              ].map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8"
                >
                  <span>{item}</span>
                  <span className="text-signal">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-5 pt-10 pb-40 sm:px-8 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-olive">
            The interview
          </p>
          <h2 className="mt-3 font-sans text-4xl font-semibold">
            이렇게 물어봅니다
          </h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-ink/70">
            가벼운 생활 질문에서 시작해, 패션 취향을 거쳐, 나를 드러내는
            방식까지 이어집니다.
          </p>
        </div>
        <ol className="space-y-0">
          {[
            ["01", "기본 정보", "지금의 생활 리듬을 가볍게 여쭙니다."],
            ["02", "패션 취향", "가장 신경 써서 꾸미는 순간을 고릅니다."],
            [
              "03",
              "성향과 자기표현",
              "성격과 옷이 만나는 지점을 이야기합니다.",
            ],
          ].map(([num, title, copy], index) => (
            <motion.li
              key={num}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              className="flex items-baseline gap-4 border-b border-ink/15 py-4"
            >
              <span className="font-display text-4xl text-signal">{num}</span>
              <div>
                <p className="font-sans text-2xl font-semibold">{title}</p>
                <p className="mt-1 text-sm text-ink/65">{copy}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-[#f4f4f0]/90 px-5 pt-3 backdrop-blur-md safe-bottom lg:hidden">
        <StartButton onStart={onStart} />
      </div>
    </main>
  );
}

function Reveal({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.85, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function StartButton({ onStart }: { onStart: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onStart}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="group flex min-h-14 w-full items-center justify-between bg-ink px-5 text-left text-paper sm:px-6 lg:w-auto lg:min-w-72"
    >
      <span className="font-sans text-lg font-semibold">인터뷰 시작하기</span>
      <motion.span
        className="ml-8 font-display text-3xl text-paper"
        initial={false}
        whileHover={{ x: 6 }}
      >
        →
      </motion.span>
    </motion.button>
  );
}

function InterviewShell({
  step,
  children,
  onBack,
  onNext,
  canNext,
  nextLabel,
}: {
  step: 1 | 2 | 3;
  children: React.ReactNode;
  onBack: () => void;
  onNext: () => void;
  canNext: boolean;
  nextLabel: string;
}) {
  const chapter = chapters[step - 1];

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-4 sm:py-6">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-3 text-left"
        >
          <Logo className="h-10 w-auto" />
          <span className="font-display text-2xl">IMD STUDIO</span>
        </button>
        <p className="font-mono text-[11px] tracking-[0.22em] text-olive">
          {chapter.index} / 03
        </p>
      </header>

      <div className="h-[3px] w-full bg-ink/10">
        <motion.div
          className="h-full bg-signal"
          initial={false}
          animate={{ width: `${(step / 3) * 100}%` }}
          transition={{ duration: 0.55, ease }}
        />
      </div>

      <div className="grid flex-1 gap-8 py-8 lg:grid-cols-[220px_1fr] lg:gap-16 lg:py-12">
        <aside className="hidden lg:block">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-olive">
            Contents
          </p>
          <ol className="mt-5 space-y-4">
            {chapters.map((item, index) => {
              const active = index + 1 === step;
              return (
                <li key={item.index} className="relative">
                  {active && (
                    <motion.span
                      layoutId="chapter-mark"
                      className="absolute -left-4 top-1 h-5 w-[3px] bg-signal"
                    />
                  )}
                  <p
                    className={`font-mono text-[10px] tracking-[0.24em] ${active ? "text-signal" : "text-mute"}`}
                  >
                    {item.index} {item.en}
                  </p>
                  <p
                    className={`mt-1 font-sans text-xl font-semibold ${active ? "text-ink" : "text-ink/45"}`}
                  >
                    {item.title}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="mt-10 border-t border-ink/15 pt-4 text-sm leading-6 text-ink/65">
            인터뷰를 마치면
            <br />
            IMD STUDIO 키링을 드립니다.
          </p>
        </aside>

        <div className="interview-scroll-pad min-w-0">{children}</div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-[#f4f4f0]/90 px-5 pt-3 backdrop-blur-md safe-bottom lg:static lg:border-0 lg:bg-transparent lg:px-0 lg:pb-10">
        <div className="mx-auto flex max-w-6xl items-center gap-3 lg:pl-[268px]">
          <button
            type="button"
            onClick={onBack}
            className="min-h-12 border border-ink/25 px-4 text-sm"
          >
            이전
          </button>
          <motion.button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            whileTap={canNext ? { scale: 0.98 } : undefined}
            className="min-h-12 flex-1 bg-ink px-5 font-sans text-base font-semibold text-paper disabled:cursor-not-allowed disabled:bg-ink/25 lg:flex-none lg:min-w-44"
          >
            {nextLabel}
          </motion.button>
        </div>
      </div>
    </main>
  );
}

function QuestionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">
        {kicker}
      </p>
      <h1 className="mt-3 max-w-3xl font-sans text-[2.05rem] font-semibold leading-[1.32] sm:text-[2.6rem]">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/65 sm:text-base sm:leading-7">
        {description}
      </p>
    </div>
  );
}

function ChoiceList({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { id: string; label: string; hint: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="grid gap-2.5">
      {options.map((option, index) => {
        const selected = value === option.id;
        return (
          <motion.button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.id)}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease }}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.985 }}
            className={`relative grid min-h-[4.25rem] w-full grid-cols-[2.75rem_minmax(0,1fr)_1.5rem] items-center gap-x-3 border px-4 py-3 text-left transition-colors sm:grid-cols-[3rem_minmax(0,1fr)_1.5rem] sm:gap-x-4 ${
              selected
                ? "border-ink text-paper"
                : "border-ink/15 bg-transparent text-ink"
            }`}
          >
            {selected && (
              <motion.span
                layoutId={`choice-${name}`}
                className="absolute inset-0 bg-ink"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span
              className={`relative z-10 font-display text-3xl leading-none ${selected ? "text-paper" : "text-ink"}`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="relative z-10 min-w-0">
              <span className="block font-sans text-lg font-semibold leading-7">
                {option.label}
              </span>
              <span
                className={`mt-0.5 block text-sm leading-5 ${selected ? "text-paper/70" : "text-ink/55"}`}
              >
                {option.hint}
              </span>
            </span>
            <span
              className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${
                selected ? "border-paper" : "border-ink/30"
              }`}
            >
              <AnimatePresence>
                {selected && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="block h-2.5 w-2.5 rounded-full bg-paper"
                  />
                )}
              </AnimatePresence>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

type QuestionProps = {
  answers: Answers;
  update: <K extends keyof Answers>(key: K, value: Answers[K]) => void;
};

function StatusQuestion({ answers, update }: QuestionProps) {
  return (
    <div>
      <QuestionHeading
        kicker="01  Basic information"
        title="현재 대학생인가요, 직장인인가요?"
        description="지금의 생활 환경을 알려 주세요. 해당하는 답이 없으면 기타를 선택해 직접 적어 주시면 됩니다."
      />
      <ChoiceList
        name="status"
        options={statusOptions}
        value={answers.status}
        onChange={(value) => update("status", value)}
      />
      <AnimatePresence initial={false}>
        {answers.status === "other" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <label className="mt-4 block">
              <span className="mb-2 block text-sm text-ink/70">
                기타 내용을 적어 주세요
              </span>
              <input
                value={answers.statusOther}
                onChange={(event) => update("statusOther", event.target.value)}
                placeholder="예: 프리랜서, 휴학생"
                required
                autoComplete="off"
                className="min-h-12 w-full border border-ink/25 bg-transparent px-4 text-[16px] outline-none focus:border-signal"
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10">
        <p className="font-sans text-lg font-semibold">
          요즘 가장 자주 머무는 곳은 어디인가요?
        </p>
        <p className="mt-1 text-sm text-ink/60">하나를 골라 주세요.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {lifestyleOptions.map((option) => {
            const selected = answers.lifestyle === option.id;
            return (
              <motion.button
                key={option.id}
                type="button"
                aria-pressed={selected}
                whileTap={{ scale: 0.96 }}
                onClick={() => update("lifestyle", option.id)}
                className={`min-h-11 border px-4 text-sm ${
                  selected ? "border-ink bg-ink text-paper" : "border-ink/20"
                }`}
              >
                {option.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function OccasionQuestion({ answers, update }: QuestionProps) {
  return (
    <div>
      <QuestionHeading
        kicker="02  Fashion & taste"
        title="가장 신경 써서 꾸미고 가는 곳은 어디인가요?"
        description="옷을 고를 때 가장 오래 고민하게 되는 순간을 하나 골라 주세요."
      />
      <ChoiceList
        name="occasion"
        options={occasionOptions}
        value={answers.occasion}
        onChange={(value) => update("occasion", value)}
      />

      <label className="mt-8 block">
        <span className="block font-sans text-lg font-semibold">
          그날의 룩을 한 문장으로 말하면?
        </span>
        <span className="mt-1 block text-sm text-ink/60">
          한 문장으로 적어 주세요.
        </span>
        <textarea
          value={answers.occasionNote}
          onChange={(event) => update("occasionNote", event.target.value)}
          rows={3}
          required
          placeholder="예: 실루엣은 여유 있게, 색은 한 톤만."
          className="mt-3 w-full resize-none border border-ink/25 bg-transparent px-4 py-3 text-[16px] leading-7 outline-none focus:border-signal"
        />
      </label>
    </div>
  );
}

function IdentityQuestion({ answers, update }: QuestionProps) {
  return (
    <div className="pb-4">
      <QuestionHeading
        kicker="03  Temperament"
        title="MBTI나 자신의 성격이 패션 스타일에 영향을 준다고 생각하시나요?"
        description="정답은 없습니다. 옷이 나를 어떻게 말하는지 편하게 이야기해 주세요."
      />
      <ChoiceList
        name="influence"
        options={influenceOptions}
        value={answers.influence}
        onChange={(value) => update("influence", value)}
      />

      <div className="mt-8">
        <p className="font-sans text-lg font-semibold">나의 MBTI는?</p>
        <p className="mt-1 text-sm text-ink/60">
          하나를 골라 주세요. 모른다면 모름을 선택해 주세요.
        </p>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {mbtiTypes.map((type) => {
            const selected = answers.mbti === type;
            return (
              <motion.button
                key={type}
                type="button"
                aria-pressed={selected}
                whileTap={{ scale: 0.94 }}
                onClick={() => update("mbti", type)}
                className={`min-h-11 border font-mono text-[13px] tracking-[0.08em] ${
                  selected ? "border-ink bg-ink text-paper" : "border-ink/20"
                }`}
              >
                {type}
              </motion.button>
            );
          })}
        </div>
      </div>

      <label className="mt-8 block">
        <span className="block font-sans text-lg font-semibold">
          옷으로 드러내고 싶은 나의 모습은 무엇인가요?
        </span>
        <span className="mt-1 block text-sm text-ink/60">
          잡지 인터뷰에 쓰일 문장으로 남겨 주세요.
        </span>
        <textarea
          value={answers.identity}
          onChange={(event) => update("identity", event.target.value)}
          rows={3}
          required
          placeholder="예: 조용하지만 분명한 사람."
          className="mt-3 w-full resize-none border border-ink/25 bg-transparent px-4 py-3 text-[16px] leading-7 outline-none focus:border-signal"
        />
      </label>

      <label className="mt-6 block">
        <span className="block font-sans text-lg font-semibold">
          절대 포기하지 않는 나만의 스타일 원칙은?
        </span>
        <span className="mt-1 block text-sm text-ink/60">
          한 문장으로 적어 주세요.
        </span>
        <textarea
          value={answers.principle}
          onChange={(event) => update("principle", event.target.value)}
          rows={3}
          required
          placeholder="예: 유행보다 내가 편한 실루엣을 먼저 고른다."
          className="mt-3 w-full resize-none border border-ink/25 bg-transparent px-4 py-3 text-[16px] leading-7 outline-none focus:border-signal"
        />
      </label>
    </div>
  );
}

function Done({
  answers,
  ticket,
  onRestart,
}: {
  answers: Answers;
  ticket: string;
  onRestart: () => void;
}) {
  const status =
    answers.status === "other"
      ? answers.statusOther
      : labelOf(statusOptions, answers.status);

  const rows = useMemo(
    () => [
      ["기본 정보", status],
      ["생활 반경", labelOf(lifestyleOptions, answers.lifestyle)],
      ["신경 쓰는 곳", labelOf(occasionOptions, answers.occasion)],
      ["그날의 룩", answers.occasionNote],
      ["성격과 스타일", labelOf(influenceOptions, answers.influence)],
      ["MBTI", answers.mbti],
      ["드러내고 싶은 나", answers.identity],
      ["스타일 원칙", answers.principle],
    ],
    [answers, status],
  );

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-5 py-6 sm:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo className="h-11 w-auto" />
          <p className="font-display text-3xl">IMD STUDIO</p>
        </div>
        <p className="font-mono text-[11px] tracking-[0.22em] text-olive">
          END
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="mt-10"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">
          Thank you
        </p>
        <h1 className="mt-3 font-sans text-[2.6rem] font-semibold leading-[1.25] sm:text-5xl">
          당신의 이야기가
          <br />
          잡지에 닿았습니다.
        </h1>
        <p className="mt-4 text-base leading-7 text-ink/75">
          인터뷰에 참여해 주셔서 감사합니다. 아래 완료 화면을 보여 주시면 IMD
          STUDIO 키링을 받으실 수 있습니다.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.55, ease }}
        className="mt-8 grid gap-6 border border-ink bg-paper/75 p-5 text-ink sm:grid-cols-[160px_1fr] sm:p-8"
      >
        <div className="flex items-center justify-center text-ink">
          <Keyring compact />
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">
            Keyring pass
          </p>
          <p className="mt-2 font-display text-5xl">{ticket || "IMD-STREET"}</p>
          <dl className="mt-5 space-y-3">
            {rows.map(([term, detail]) => (
              <div
                key={term}
                className="grid grid-cols-[7.5rem_1fr] gap-3 border-t border-ink/15 pt-3 text-sm"
              >
                <dt className="text-olive">{term}</dt>
                <dd className="text-ink">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-8 mb-8 min-h-12 border border-ink/25 px-5 text-sm"
      >
        처음으로
      </button>
    </main>
  );
}
